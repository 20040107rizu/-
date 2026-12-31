// Art direction per district. Colours are linear-ish hex, tuned under the ACES curve in post.js.
export const ZONE = {
  akari: { name: '赤提灯通り', en: 'AKA-CHOCHIN AVE.', fog: 0x2b0a1c, sky: 0x07040f, haze: 0x8a1f35, edge: 0xff3a20, ground: 0x12060a, key: 0xffb48a, amb: 1.0,
    props: [['hangiri', 2], ['shoyu', 1], ['plates', 2], ['neon', 3], ['yunomi', 1]], lantern: 1 },
  yunomi: { name: '湯呑み摩天楼', en: 'YUNOMI HEIGHTS', fog: 0x0a1838, sky: 0x03050f, haze: 0x2450a8, edge: 0x22b4ff, ground: 0x050a18, key: 0xbcd4ff, amb: 1.0,
    props: [['yunomi', 6], ['plates', 3], ['neon', 1.6]], lantern: .35 },
  wasabi: { name: 'わさび峠', en: 'WASABI PASS', fog: 0x0f2618, sky: 0x030a08, haze: 0x3c7a30, edge: 0x7dff3a, ground: 0x07140a, key: 0xe2ffc0, amb: 1.05,
    props: [['wasabi', 6], ['gari', 2], ['hedge', 3], ['neon', .5]], lantern: .5 },
  shoyu: { name: '醤油海岸', en: 'SHOYU BAY', fog: 0x2a1407, sky: 0x080302, haze: 0xb85a14, edge: 0xffa01e, ground: 0x0c0402, key: 0xffd09a, amb: 1.0,
    props: [['shoyu', 6], ['hangiri', 1], ['plates', 1], ['neon', 1]], lantern: .6 },
  ginshari: { name: '銀シャリ雪原', en: 'GINSHARI SNOWFIELD', fog: 0x3a4a68, sky: 0x0a1020, haze: 0xa8c0e8, edge: 0xff7ab0, ground: 0x8090ac, key: 0xeaf2ff, amb: 1.25,
    props: [['rice', 6], ['gari', 1.5], ['yunomi', .8], ['neon', .8]], lantern: .6 },
};
