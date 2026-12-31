# 素材と権利（CREDITS）

『寿司、曲がれ。』で使っている素材・ツールの出どころとライセンスです。すべて**商用利用・アプリへの組み込みが可能**なものだけを使っています。

## このゲームのために作ったもの
| 種類 | 内容 | 作り方 |
|---|---|---|
| 3Dモデル | 寿司12種・大将・箸・本マグロ・新幹線・提灯・皿 など | Blender (bpy) のスクリプト `tools/models.py` |
| テクスチャ | ネタの身・レーン・のれん・皿・看板 など27枚 | `tools/textures.py` |
| 画面・光・炎・湯気・水面 | シェーダーとパーティクル | `src/world.js`, `src/post.js` |
| ゲームルール・UI・文章・歌詞 | 企画・文章ともオリジナル | `src/`, `assets-src/voices.json` |
| 音楽 8曲 | 下の「音楽」参照 | ACE-Step 1.5 で生成し、編集・分離・ミックス |
| 声 | 下の「声」参照 | Irodori-TTS v5 で生成（実在の人の声のコピーではなく、文章の説明から作った架空の声） |
| 効果音 | 63種類・178バリエーション | 下の実録音とサンプル音源を重ねて `tools/sfx.py` で制作 |

## 音楽・声・音づくりに使ったもの
| 名前 | 用途 | ライセンス |
|---|---|---|
| [ACE-Step 1.5](https://github.com/ace-step/ACE-Step-1.5) | 作曲・演奏・歌（生成） | MIT（モデル・コード） |
| [Irodori-TTS v5 Small](https://huggingface.co/Aratako/Irodori-TTS-v5-Small) | キャラクターの声（生成） | MIT |
| [Demucs](https://github.com/facebookresearch/demucs) | 曲を楽器ごとに分ける処理 | MIT |
| [MuseScore_General SoundFont](https://ftp.osuosl.org/pub/musescore/soundfont/MuseScore_General/) | 琴・三味線・太鼓・尺八・銅鑼など（実楽器のサンプル） | MIT |
| [FSD50K](https://zenodo.org/records/4060432) / Freesound | 実録音（下の一覧）。CC0のものだけを選別 | CC0 1.0（各クリップ） |

## プログラム・文字
| 名前 | ライセンス |
|---|---|
| [three.js](https://threejs.org/) | MIT |
| [esbuild](https://esbuild.github.io/)（ビルドのみ） | MIT |
| Dela Gothic One / Yuji Boku / DotGothic16 / Zen Kaku Gothic New（Google Fonts） | SIL Open Font License 1.1 |

## 実録音の一覧（Freesound・すべて CC0 1.0 / パブリックドメイン相当）
表示の義務はありませんが、感謝をこめて。

| Freesound ID | タイトル | 投稿者 |
|---|---|---|
| [12000](https://freesound.org/s/12000/) | Dist_Chr_G_rock_pm.wav | SpeedY |
| [54505](https://freesound.org/s/54505/) | sneeze.wav | sagetyrtle |
| [59995](https://freesound.org/s/59995/) | swosh-08.flac - "stick cutting air" | qubodup |
| [79014](https://freesound.org/s/79014/) | Bike Tire Quick Double Stop.wav | RoofDog |
| [108278](https://freesound.org/s/108278/) | cash register.mp3 | SoundCollectah |
| [141273](https://freesound.org/s/141273/) | Train horn, Departs | OroborosNZ |
| [146234](https://freesound.org/s/146234/) | saw_switched_off_2.wav | Ferdinger |
| [157432](https://freesound.org/s/157432/) | Gong | qubodup |
| [166963](https://freesound.org/s/166963/) | Small_Slap_001.wav | jamesabels |
| [166971](https://freesound.org/s/166971/) | Slap_003.wav | jamesabels |
| [166972](https://freesound.org/s/166972/) | Slap_002.wav | jamesabels |
| [166975](https://freesound.org/s/166975/) | Slap_007.wav | jamesabels |
| [177888](https://freesound.org/s/177888/) | torch.wav | patrick_gillis |
| [198374](https://freesound.org/s/198374/) | sneeze 2 | organicmanpl |
| [209578](https://freesound.org/s/209578/) | Cash Register Purchase | Zott820 |
| [264135](https://freesound.org/s/264135/) | creak10.wav | Reitanna |
| [264154](https://freesound.org/s/264154/) | creak8.wav | Reitanna |
| [267246](https://freesound.org/s/267246/) | BerlinGameScene.com Crowd Cheer 4 | BerlinGameScene |
| [267247](https://freesound.org/s/267247/) | BerlinGameScene.com Crowd Cheer 3 | BerlinGameScene |
| [267248](https://freesound.org/s/267248/) | BerlinGameScene.com Crowd Cheer 2 | BerlinGameScene |
| [267904](https://freesound.org/s/267904/) | bike_brake2.wav | ChemiCatz |
| [273868](https://freesound.org/s/273868/) | water drop 3.aif | beskhu |
| [273869](https://freesound.org/s/273869/) | water drop 2.aif | beskhu |
| [273870](https://freesound.org/s/273870/) | water drop 1.aif | beskhu |
| [324895](https://freesound.org/s/324895/) | Crowd gasp.wav | Adam_N |
| [333396](https://freesound.org/s/333396/) | Gasp 4.wav | jayfrosting |
| [333412](https://freesound.org/s/333412/) | Gasp 1 with surprise.wav | jayfrosting |
| [341937](https://freesound.org/s/341937/) | Sizzling meat 2.wav | Qwirkie |
| [343878](https://freesound.org/s/343878/) | big gasp.wav | Reitanna |
| [344407](https://freesound.org/s/344407/) | Male Gasp 1.wav | jawbutch |
| [345054](https://freesound.org/s/345054/) | epson receipt printer5 | azumarill |
| [363712](https://freesound.org/s/363712/) | Cafe_burger_king_161021_0310.wav | AlexanderChe |
| [364848](https://freesound.org/s/364848/) | Japan_Kashiwa_Shrine_Dropping_Coins_in_Donation_Box.wav | RutgerMuller |
| [367434](https://freesound.org/s/367434/) | ffrenada cotxe.wav | lluiset7 |
| [371914](https://freesound.org/s/371914/) | Sink BLOP sound | 13GPanska_Stanek_Vojtech |
| [375530](https://freesound.org/s/375530/) | Gong (gong_hit_ff.wav) | Samulis |
| [375531](https://freesound.org/s/375531/) | Gong (gong_hit_ff_hard.wav) | Samulis |
| [375533](https://freesound.org/s/375533/) | Gong (gong_hit_mf.wav) | Samulis |
| [378331](https://freesound.org/s/378331/) | receipt printing.wav | 13F_Panska_Tlolkova_Matilda |
| [381375](https://freesound.org/s/381375/) | Laugh Crowd 1.mp3 | FunWithSound |
| [382673](https://freesound.org/s/382673/) | Wet Sloppy Eating.wav | bbrocer |
| [383201](https://freesound.org/s/383201/) | Slap - Cartoony | AdminMP |
| [386162](https://freesound.org/s/386162/) | Gas furnace - Relaxed ignition | ldezem |
| [386164](https://freesound.org/s/386164/) | Gas furnace - Ignition long | ldezem |
| [386379](https://freesound.org/s/386379/) | Torch - Ignite flame on | ldezem |
| [386380](https://freesound.org/s/386380/) | Torch - Ignite flame bang | ldezem |
| [386384](https://freesound.org/s/386384/) | Torch - Gas flow | ldezem |
| [386385](https://freesound.org/s/386385/) | Torch - Ignite flame on soft | ldezem |
| [387957](https://freesound.org/s/387957/) | Metal sound 9 (knife unsheathed) | giddster |
| [388284](https://freesound.org/s/388284/) | Water drop | matypresidente |
| [389432](https://freesound.org/s/389432/) | Tea Cup Clank.wav | RossBell |
| [389458](https://freesound.org/s/389458/) | Whoosh_1.wav | lzmraul |
| [389690](https://freesound.org/s/389690/) | Small Knife Whoosh.wav | meggiepie |
| [389804](https://freesound.org/s/389804/) | Shattering Glass.wav | krnash |
| [389805](https://freesound.org/s/389805/) | Tearing Cotton Cloth.wav | krnash |
| [390864](https://freesound.org/s/390864/) | PaperRipped03.wav | nickyg11p |
| [394911](https://freesound.org/s/394911/) | plates on the sink | nikviolinist97 |
| [395264](https://freesound.org/s/395264/) | Sword Movement Single 3 | deleted_user_6479820 |
| [395265](https://freesound.org/s/395265/) | Sword Movement Single 2 | deleted_user_6479820 |
| [395266](https://freesound.org/s/395266/) | Sword Movement Single 1 | deleted_user_6479820 |
| [395342](https://freesound.org/s/395342/) | Woosh 7 | ihitokage |
| [395368](https://freesound.org/s/395368/) | Swish 5 | ihitokage |
| [396240](https://freesound.org/s/396240/) | Welding_Electric Sparks.wav | weaveofkev |
| [397317](https://freesound.org/s/397317/) | kids_WOAH.wav | DesignDean |
| [397435](https://freesound.org/s/397435/) | Crowd Cheer II | FoolBoyMedia |
| [397608](https://freesound.org/s/397608/) | Scissors cutting paper 1 | swordofkings128 |
| [397609](https://freesound.org/s/397609/) | Scissors cutting paper 2 | swordofkings128 |
| [398396](https://freesound.org/s/398396/) | Knife scrape | Caitlin_100 |
| [398496](https://freesound.org/s/398496/) | wind chimes - single 04.wav | Anthousai |
| [398764](https://freesound.org/s/398764/) | chips - crunch - short.wav | Anthousai |
| [398768](https://freesound.org/s/398768/) | chips - crunch - wide.wav | Anthousai |
| [398886](https://freesound.org/s/398886/) | jelly beans 01.wav | Anthousai |
| [399234](https://freesound.org/s/399234/) | Bar chimes 01.wav | ubik83 |
| [400112](https://freesound.org/s/400112/) | Natural Metal Coin Sound 4.wav | shnur_ |
| [400113](https://freesound.org/s/400113/) | Natural Metal Coin Sound 3.wav | shnur_ |
| [400115](https://freesound.org/s/400115/) | Natural Metal Coin Sound 1.wav | shnur_ |
| [400116](https://freesound.org/s/400116/) | Natural Metal Coin Sound 5.wav | shnur_ |
| [400997](https://freesound.org/s/400997/) | Deep Thumps.wav | eardeer |
| [401619](https://freesound.org/s/401619/) | Bottle Smash | Roxis_Boy |
| [402203](https://freesound.org/s/402203/) | Simple Swoosh_28.wav | s-cheremisinov |
| [402204](https://freesound.org/s/402204/) | Simple Swoosh_27.wav | s-cheremisinov |
| [402209](https://freesound.org/s/402209/) | Simple Swoosh_30.wav | s-cheremisinov |
| [402238](https://freesound.org/s/402238/) | Simple Swoosh_04.wav | s-cheremisinov |
| [402245](https://freesound.org/s/402245/) | Simple Swoosh_06.wav | s-cheremisinov |
| [402402](https://freesound.org/s/402402/) | splatter.wav | MattLeschuck |
| [402657](https://freesound.org/s/402657/) | Swish Toss | deleted_user_6479820 |
| [403057](https://freesound.org/s/403057/) | hooray.wav | Vesperia94 |
| [404477](https://freesound.org/s/404477/) | Glass Clink.wav | Trainscough5407 |
| [405320](https://freesound.org/s/405320/) | Paper Crumble.wav | tberger2168 |
| [405705](https://freesound.org/s/405705/) | found matress hit.wav | apinasaundi |
| [405753](https://freesound.org/s/405753/) | sizzle4-water-into-hot-pan.wav | davidh4976 |
| [405754](https://freesound.org/s/405754/) | sizzle3-water-into-hot-pan.wav | davidh4976 |
| [405755](https://freesound.org/s/405755/) | sizzle2-water-into-hot-pan.wav | davidh4976 |
| [406073](https://freesound.org/s/406073/) | water - ice - cooler - dropping a chunk of ice into cooler 01.wav | Anthousai |
| [406270](https://freesound.org/s/406270/) | hit - wooden 04.wav | Anthousai |
| [406271](https://freesound.org/s/406271/) | hit - wooden 03.wav | Anthousai |
| [406272](https://freesound.org/s/406272/) | hit - wooden 02.wav | Anthousai |
| [406273](https://freesound.org/s/406273/) | hit - wooden 01.wav | Anthousai |
| [406274](https://freesound.org/s/406274/) | hit - wooden 08.wav | Anthousai |
| [406275](https://freesound.org/s/406275/) | hit - wooden 07.wav | Anthousai |
| [406276](https://freesound.org/s/406276/) | hit - wooden 06.wav | Anthousai |
| [406277](https://freesound.org/s/406277/) | hit - wooden 05.wav | Anthousai |
| [406278](https://freesound.org/s/406278/) | hit - wooden 09.wav | Anthousai |
| [406336](https://freesound.org/s/406336/) | crunch crispy breadbun | Slowmote |
| [406717](https://freesound.org/s/406717/) | Tea Cups Clinking_medium.wav | tlcolbe |
| [406718](https://freesound.org/s/406718/) | Tea Cups Clinking_loud.wav | tlcolbe |
| [406719](https://freesound.org/s/406719/) | Tea Cups Clinking_hearty.wav | tlcolbe |
| [410335](https://freesound.org/s/410335/) | Water drop / Splash | bxyorna |
| [411034](https://freesound.org/s/411034/) | SpitintoSinkSplat.wav | anvil278 |
| [411370](https://freesound.org/s/411370/) | Gong_01.wav | penetrermind |
| [415136](https://freesound.org/s/415136/) | singing bowl - single strike 5 | s-light |
| [415137](https://freesound.org/s/415137/) | singing bowl - single strike 4 | s-light |
| [417660](https://freesound.org/s/417660/) | Long-haul train passing by very fast.wav | dersinnsspace |
| [418513](https://freesound.org/s/418513/) | displacement_a_plate.wav | 14FPanskaKremenakova_Marie |
| [418897](https://freesound.org/s/418897/) | Applause.wav | Lynx_5969 |
| [418970](https://freesound.org/s/418970/) | explosion.wav | WhaTThes |
| [420117](https://freesound.org/s/420117/) | 14_sand_paper.wav | 14F_Panska_Dittrichova_Diana |
| [420356](https://freesound.org/s/420356/) | Crash.wav | Eponn |
| [421168](https://freesound.org/s/421168/) | crowd.wav | johnnyguitar01 |
| [421829](https://freesound.org/s/421829/) | Tibetan bowl_center hit.wav | dersinnsspace |
| [422864](https://freesound.org/s/422864/) | WindWhistleReverb.wav | ciaranm758 |
| [422866](https://freesound.org/s/422866/) | WindWhistle1.wav | ciaranm758 |
| [423336](https://freesound.org/s/423336/) | Clad Quarter 7 | greenvwbeetle |
| [423339](https://freesound.org/s/423339/) | Silver Quarter 3 | greenvwbeetle |
| [423488](https://freesound.org/s/423488/) | pouring water 1.wav | swordofkings128 |
| [426021](https://freesound.org/s/426021/) | Car Accident with Squeal and Crash | HoBoTrails |
| [426815](https://freesound.org/s/426815/) | paper_rustle_2.wav | StarTowerStudio |
| [429148](https://freesound.org/s/429148/) | 23-TakingKnifeOut.wav | cazadordoblekatana |
| [432422](https://freesound.org/s/432422/) | FOLEY_bottlecap_skidding_2.wav | WilliamJMeyer |
| [434143](https://freesound.org/s/434143/) | Cork pop.wav | mfearnley |
| [434344](https://freesound.org/s/434344/) | Buzzing old fridge | draftcraft |
| [434430](https://freesound.org/s/434430/) | explosion05.wav | V-ktor |
| [434431](https://freesound.org/s/434431/) | explosion09.wav | V-ktor |
| [434627](https://freesound.org/s/434627/) | ding.wav | Dr. Macak |
| [435414](https://freesound.org/s/435414/) | explosion11.wav | V-ktor |
