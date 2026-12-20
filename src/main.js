// سفينة الدول — نقطة الدخول
import './ui/style.css';
import { Game } from './game/game.js';

const game = new Game();
game.init().catch((e) => {
  console.error(e);
  const t = document.getElementById('boottxt');
  if (t) t.textContent = 'تعذّر تشغيل الرسوم ثلاثية الأبعاد (WebGL) على هذا الجهاز: ' + (e && e.message ? e.message : e);
});
