# Rebuilding this GBA project on Debian 13 x86-64

The local bootstrap installs Butano 21.11.0, GCC for ARM 14.2.1, newlib headers, binutils, devkitARM rules and startup code, bin2s, gbafix and mmutil 1.10.1. It leaves the system compiler unchanged. It preserves source licenses under the chosen tool directory. The project does not need the full newlib binary package.

Use Bash, curl, GNU Make, gcc, dpkg-deb, tar, sha256sum, Node.js, Python 3 with a python command and the packages from requirements.txt. Run these commands from the project root after placing bootstrap.sh in tools. Use a fresh tool directory outside the project and a path without spaces.

```sh
bash tools/bootstrap.sh "$PWD/../tc"
. ../tc/env
bash tools/assets.sh
make -C station -j6 LIBBUTANO="$LIBDIR" LIBS=-lgcc
```

The test harness reads the corresponding station/station.elf. Keep the ELF with its own station/station.gba when running tests. Set MGBA_CORE to the local mGBA libretro shared library before running tools/emulator.sh. Node and Python regenerate the pixel sheets and audio banks. Use tools/assets.sh again after changing asset generators.

For offline setups, retain the tc/cache folder from one successful run and copy it under the chosen new tool directory before running bootstrap.sh. The script verifies all ten archives before unpacking them and downloads only missing files. If a checksum fails, compare the original release and commit before changing the expected hash. Standard devkitARM users can follow the main README instead.

For reference, the isolated 0.16 build produced 9,624,252 bytes with SHA-256 6addb1b711a290add989042884ae9749e3b93d7068c401ae87a6798b0a725a13. That matches the earlier delivered ROM byte for byte.
