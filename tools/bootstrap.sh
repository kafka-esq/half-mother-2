#!/usr/bin/env bash
# Rebuild a local ARM7TDMI compiler and Butano toolchain on x86_64 Debian 13.
# Pass a new destination or rerun with the same cached downloads.
# Fetches only the archives listed below. No system packages are modified.
set -euo pipefail
prefix=${1:-"$PWD/tc"}
mkdir -p "$prefix"
cd "$prefix"
mkdir -p cache
fetch(){
    local url=$1 file="cache/$2" digest=$3
    if [[ ! -f "$file" ]]; then
        curl --fail --location --silent --show-error --retry 2 "$url" -o "$file.tmp"
        mv "$file.tmp" "$file"
    fi
    printf '%s  %s\n' "$digest" "$file" | sha256sum -c -
    if [[ $file == *.deb ]]; then
        dpkg-deb -x "$file" sys
    else
        mkdir -p "$4"
        tar xzf "$file" -C "$4" --strip-components=1
    fi
}
fetch "https://codeload.github.com/GValiente/butano/tar.gz/refs/tags/21.11.0" butano.tgz 497fb45fb64117be5a9f96d078dea57a3f782c59df0d9e000d2f63eccf8a44c8 butano-21.11.0
fetch "https://deb.debian.org/debian/pool/main/b/binutils-arm-none-eabi/binutils-arm-none-eabi_2.44-3+23+b1_amd64.deb" binutils.deb c9c4944e54de852536b4f6a238a682c38a6243cdc2843dd1c4f587e046c0615b
fetch "https://deb.debian.org/debian/pool/main/g/gcc-arm-none-eabi/gcc-arm-none-eabi_14.2.rel1-1_amd64.deb" gcc.deb 99252fdda02ad134e8c3c344d3c843f7aa5c0d006e92a5b3d53daf4bd935b5d3
fetch "https://deb.debian.org/debian/pool/main/n/newlib/libnewlib-dev_4.5.0.20241231-1_all.deb" newlib.deb feb2ed49a464b0346e42c3506088a41025273bff5f8e6bc5777afeac3704b3c1
fetch "https://deb.debian.org/debian/pool/main/libs/libstdc++-arm-none-eabi/libstdc++-arm-none-eabi-dev_14.2.rel1-1+29_all.deb" stdlib.deb 2523955f5f08466fad8166e78b78bc0d3ee4a19f0d52d97f7960a1fcbf261e81
fetch "https://codeload.github.com/devkitPro/devkitarm-crtls/tar.gz/1c0c10257c44bbb5a433453bb6bba91582825492" crtls.tgz 5729f1421496a37c4a26bee2f0484284c95569c56e082230839ef47a55104e1d devkitarm-crtls-master
fetch "https://codeload.github.com/devkitPro/devkitarm-rules/tar.gz/51d6f3a928e1c6486afaea114e28093c025feeeb" devkitarm-rules.tgz 1cece4058c6583a2e780ad4ff6f038945f081f69766c512d9f19a2cf6baf2013 devkitarm-rules-master
fetch "https://codeload.github.com/devkitPro/gba-tools/tar.gz/054d507f90d32784274b6cf7e03f1c43d02d7a57" gba-tools.tgz cd9218f17c2b803c419645d5c33d53edd256addf0c35d9ac419d875df931dc7b gba-tools-master
fetch "https://codeload.github.com/devkitPro/general-tools/tar.gz/46086605cdc63fb02ba0ed08cdc00801ba00c6f0" general-tools.tgz 4f7ed57ea5be9ffb8f4807ebb558122675fd1cd38b30d111efe2b23121911dde general-tools-master
fetch "https://codeload.github.com/devkitPro/mmutil/tar.gz/8b0792e45852b58fda4def4d263e246d3a73662d" mmutil.tgz f5302bd2535a2f4411f6a305e26161ce4ca65de402192a562089ad963e285ba3 mmutil-master
ln -sfn sys/usr devkitARM
cat > env <<'TOOLCHAIN_ENV'
export T=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
export DEVKITPRO=$T
export DEVKITARM=$T/devkitARM
export PATH=$DEVKITARM/bin:$PATH
export LIBDIR=$T/butano-21.11.0/butano
TOOLCHAIN_ENV
. ./env
ln -sfn ../../include/newlib sys/usr/lib/arm-none-eabi/include
mkdir -p sys/usr/lib/arm-none-eabi/lib
cp devkitarm-rules-master/{base_rules,gba_rules,base_tools} sys/usr
cp devkitarm-crtls-master/{gba.specs,gba_cart.ld} sys/usr/lib/arm-none-eabi/lib
arm-none-eabi-gcc -mcpu=arm7tdmi -mthumb -c devkitarm-crtls-master/gba_crt0.s -o sys/usr/lib/arm-none-eabi/lib/gba_crt0.o
gcc -O2 -DPACKAGE_VERSION='"1.10.1"' -Wno-multichar mmutil-master/source/*.c -o sys/usr/bin/mmutil -lm
gcc -O2 -DPACKAGE_STRING='"general-tools 1.4.4"' general-tools-master/bin2s.c -o sys/usr/bin/bin2s
gcc -O2 -DPACKAGE_VERSION='"1.0"' gba-tools-master/src/gbafix.c -o sys/usr/bin/gbafix
arm-none-eabi-gcc -print-file-name=gba.specs
