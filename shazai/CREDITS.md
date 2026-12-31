# 素材と権利（CREDITS）

『謝罪の達人』で使っている素材・ツールの出どころとライセンスです。すべて**商用利用・アプリへの組み込みが可能**なものだけを使っています。
登場する会社・人物・報道機関・投稿・宇宙人は、すべて架空のものです。

## このゲームのために作ったもの
| 種類 | 内容 | 作り方 |
|---|---|---|
| 人物 6人 | 社長・役員2人・記者2人・宇宙人 | MakeHuman の素体（CC0）から体型・顔・表情・頭身を `tools/human.py` で作り、ゲーム用に書き出し。質感・汗・スーツのシワは `src/mats.js` |
| 会見場 6か所・カメラの群れ・花びら・炎・後光 | すべてプログラムで生成 | `src/rooms.js`, `src/stage.js`, `src/post.js` |
| 不祥事112件・台詞・ニュース・投稿・画面 | 企画・文章ともオリジナル | `src/scandals.js`, `src/data.js`, `assets-src/voices.json` |
| 音楽 8曲と短い合唱・速報音 | 下の「音」参照 | ACE-Step 1.5 で生成し、選別・編集 |
| 声 約310本 | 下の「音」参照 | Irodori-TTS v5 で生成（実在の人の声のコピーではなく、文章の説明から作った架空の声） |
| 効果音 36種類・88バリエーション＋環境音6種類 | 実録音とサンプル音源を重ねて制作 | `tools/sfx.py` |
| アイコン・起動画面・共有画像 | ゲーム内の3Dをそのまま撮影 | `src/icon.js`, `tools/home.cjs` |

## 人物
| 名前 | 用途 | ライセンス |
|---|---|---|
| [MakeHuman / MPFB2](https://static.makehumancommunity.org/) の素体・変形データ・骨 | 人物の体と顔 | CC0 1.0 |
| MakeHuman system assets（スーツ・靴・髪・眉・まつ毛・歯・舌・肌） | 人物の服と髪 | CC0 1.0（2020年9月に全素材をCC0で公開） |

## 音
| 名前 | 用途 | ライセンス |
|---|---|---|
| [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) | 作曲・演奏・歌（生成） | MIT |
| [Irodori-TTS v5 Small](https://huggingface.co/Aratako/Irodori-TTS-v5-Small) | 声（生成） | MIT |
| [MuseScore_General SoundFont](https://ftp.osuosl.org/pub/musescore/soundfont/MuseScore_General/) | 鐘・ハープ・合唱・オルガン・金管・太鼓（実楽器のサンプル） | MIT |
| [FSD50K](https://zenodo.org/records/4060432) / Freesound | 実録音（下の一覧）。CC0のものだけを選別 | CC0 1.0 |

## プログラム・文字
| 名前 | ライセンス |
|---|---|
| [three.js](https://threejs.org/) | MIT |
| [esbuild](https://esbuild.github.io/)（ビルドのみ） | MIT |
| Shippori Mincho B1 / Yuji Boku / Zen Kaku Gothic New（Google Fonts） | SIL Open Font License 1.1 |

## 実録音の一覧（Freesound・すべて CC0 1.0）
表示の義務はありませんが、深くお礼申し上げます。

| Freesound ID | タイトル | 投稿者 |
|---|---|---|
| [12000](https://freesound.org/s/12000/) | Dist_Chr_G_rock_pm.wav | SpeedY |
| [61059](https://freesound.org/s/61059/) | 350d shutter.wav | xef6 |
| [69307](https://freesound.org/s/69307/) | crowd  sm conf rm  jumbled conversations 2.wav | cognito perceptu |
| [80448](https://freesound.org/s/80448/) | LowerCrunchyHammerGavel.WAV | TurtleLG |
| [127555](https://freesound.org/s/127555/) | Leather.wav | romulofs |
| [146977](https://freesound.org/s/146977/) | Desk Thud.wav | JWMalahy |
| [151892](https://freesound.org/s/151892/) | Sitting down in chair.aif | carroll27 |
| [153135](https://freesound.org/s/153135/) | air conditioning.wav | victoriarey91 |
| [157812](https://freesound.org/s/157812/) | DSLR Camera Click | akonze |
| [173941](https://freesound.org/s/173941/) | wood hammer, gavel, knock, pound, jury, court.mp3 | JohnsonBrandEditing |
| [186924](https://freesound.org/s/186924/) | Fire_Loop.wav | ReadeOnly |
| [186932](https://freesound.org/s/186932/) | fire_explosion.wav | ReadeOnly |
| [188204](https://freesound.org/s/188204/) | Wooden chair, slide scrape on wood floor.wav | SpliceSound |
| [198938](https://freesound.org/s/198938/) | Applause | gieltman |
| [199347](https://freesound.org/s/199347/) | Paper Bag and Bottle Wrap Up FF392.aif | martinimeniscus |
| [208689](https://freesound.org/s/208689/) | jacket zipping and rustling | Ownederd |
| [211004](https://freesound.org/s/211004/) | Paper Crumple 2.mp3 | MrOmNomNom3 |
| [260123](https://freesound.org/s/260123/) | Indoor adult murmur, large group.wav | SpliceSound |
| [262981](https://freesound.org/s/262981/) | Audience_Laughing22.wav | Alcappuccino |
| [264376](https://freesound.org/s/264376/) | small crowd gasp shock surprise | HowardV |
| [270871](https://freesound.org/s/270871/) | Nikon D800 Shutter 1_125 Sec noLens.mp3 | spy15 |
| [270877](https://freesound.org/s/270877/) | Nikon D800 Shutter 1_2 Sec noLens.mp3 | spy15 |
| [270878](https://freesound.org/s/270878/) | Nikon D800 Shutter 1_125 Sec with Lens.mp3 | spy15 |
| [270879](https://freesound.org/s/270879/) | Nikon D800 Shutter 1_8000_continuous Sec with Lens.mp3 | spy15 |
| [271010](https://freesound.org/s/271010/) | Camera Shutter Click | Kodack |
| [272017](https://freesound.org/s/272017/) | Canon Shutter | aldenroth2 |
| [320139](https://freesound.org/s/320139/) | Drink Sip and Swallow | OwlStorm |
| [321143](https://freesound.org/s/321143/) | Concrete and Glass breaking in dumpster | rodincoil |
| [324894](https://freesound.org/s/324894/) | Crowd laugh.wav | Adam_N |
| [324895](https://freesound.org/s/324895/) | Crowd gasp.wav | Adam_N |
| [332661](https://freesound.org/s/332661/) | big thud.wav | Reitanna |
| [332668](https://freesound.org/s/332668/) | big thud2.wav | Reitanna |
| [333397](https://freesound.org/s/333397/) | Gasp 5 with shock.wav | jayfrosting |
| [333412](https://freesound.org/s/333412/) | Gasp 1 with surprise.wav | jayfrosting |
| [336007](https://freesound.org/s/336007/) | Multiple Deep Explosions (Noisy rec) | Rudmer_Rotteveel |
| [346682](https://freesound.org/s/346682/) | Crowd awkward laughter.wav | Adam_N |
| [348767](https://freesound.org/s/348767/) | road flare ignite burns.wav | frankelmedico |
| [351296](https://freesound.org/s/351296/) | Camera shutter.wav | apolloaiello |
| [369981](https://freesound.org/s/369981/) | Stone dropping to ground_northern87 | northern87 |
| [377526](https://freesound.org/s/377526/) | Cracking.wav | 13FPanska_Machacova_Petra |
| [378680](https://freesound.org/s/378680/) | hammer down breakers in scaffolding | 13FPanská_Tolar_David |
| [381656](https://freesound.org/s/381656/) | oblékání a svlékání bundy - dressing and undressing jackets.wav | 13FPanska_Prochazkova_Lucie |
| [387924](https://freesound.org/s/387924/) | Fire -massive no cracking.wav | Aegersum |
| [395881](https://freesound.org/s/395881/) | Ventilation shut down.wav | jokallset |
| [396429](https://freesound.org/s/396429/) | ClothingEquip.mp3 | SoundEffEcks |
| [397434](https://freesound.org/s/397434/) | Crowd Cheer | FoolBoyMedia |
| [398897](https://freesound.org/s/398897/) | paper - crumple 02.wav | Anthousai |
| [406270](https://freesound.org/s/406270/) | hit - wooden 04.wav | Anthousai |
| [406271](https://freesound.org/s/406271/) | hit - wooden 03.wav | Anthousai |
| [406272](https://freesound.org/s/406272/) | hit - wooden 02.wav | Anthousai |
| [406273](https://freesound.org/s/406273/) | hit - wooden 01.wav | Anthousai |
| [406274](https://freesound.org/s/406274/) | hit - wooden 08.wav | Anthousai |
| [406275](https://freesound.org/s/406275/) | hit - wooden 07.wav | Anthousai |
| [406276](https://freesound.org/s/406276/) | hit - wooden 06.wav | Anthousai |
| [406277](https://freesound.org/s/406277/) | hit - wooden 05.wav | Anthousai |
| [406278](https://freesound.org/s/406278/) | hit - wooden 09.wav | Anthousai |
| [418853](https://freesound.org/s/418853/) | clean wet gulps.wav | Wizage |
| [418897](https://freesound.org/s/418897/) | Applause.wav | Lynx_5969 |
| [420735](https://freesound.org/s/420735/) | Knocking on a wooden door | Ph4n10m |
| [432327](https://freesound.org/s/432327/) | Medium Crowd Clapping 4 | jentlemen |
| [432330](https://freesound.org/s/432330/) | Medium Crowd Clapping 1 | jentlemen |
