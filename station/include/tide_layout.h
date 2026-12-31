#pragma once
namespace tide {
// Tiles are 16px. First row at y64. Rock #, open sand ., hatch o,
// relay *, supply F. S spawn and E exit are also solid rock.
constexpr const char layout[3][5][16]={
 {
  "......#F#......",
  ".###........##.",
  "##S#.####...#E#",
  ".###.####..####",
  "..o.o.###...##."
 },
 {
  "..F#...*...###.",
  ".....o.....#E##",
  ".###..###..###.",
  "##S#..###......",
  ".##.o..#.....#."
 },
 {
  ".###...#...*...",
  ".#S#...##...##.",
  "..#.o..###..#E#",
  ".....o..#...###",
  ".*..F#.....###."
 }
};
}
