// オンライン（協力・対戦・交換）の 絵の 指示文。art-prompts.js から よぶ
module.exports = (add, STYLE) => {
  add('icon/menu_online.png', `${STYLE.icon} Menu button icon for online play: a small glowing blue globe with a friendly dinosaur head peeking from each side and tiny signal waves, like friends connecting from far away.`);
  add('icon/online_raid.png', `${STYLE.icon} Co-op raid icon: three small brave dinosaurs standing side by side, seen from behind, facing a HUGE dark silhouette of a giant dinosaur with glowing red eyes; a little sparkle of courage above the small ones.`);
  add('icon/online_vs.png', `${STYLE.icon} One-on-one battle icon: two dinosaur heads facing each other nose to nose (one red-orange, one blue), with a bright yellow lightning spark between them.`);
  add('icon/online_trade.png', `${STYLE.icon} Trade icon: two hands from opposite sides each holding a glowing cracked fossil rock (one blue light, one gold light), with two curved arrows circling between them (exchange).`);
  add('bg/online.png', `${STYLE.bg} Scene: an evening plaza in front of the island museum where explorers meet: a tall brass radio tower with glowing antenna lights, colorful paper lanterns, a big round stone meeting table with a map, stars appearing in a purple-blue sky. Calm and readable so menus and text can sit on top; keep the middle area simple.`);
  add('ui/vs.png', `${STYLE.text} The letters "VS" only (Latin letters, no Japanese): huge, heavy and slanted, metallic gold-and-red with a thick dark outline, crackling lightning and small sparks around them. Square 1024x1024.`);
  add('fx/raid_aura.png', `${STYLE.fx} A menacing boss aura that sits BEHIND a giant creature: a wide ring of dark red and purple energy flames swirling outward, with small rocks and embers floating, empty and transparent in the center (the creature is drawn there). Fully transparent background, only the aura.`);
};
