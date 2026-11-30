(function(){var k='ruffruff_lang',cur='ko';
function btns(){document.querySelectorAll('[data-set-lang]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-set-lang')===cur)})}
function set(l){cur=l;document.documentElement.setAttribute('data-lang',l);document.documentElement.lang=l;try{localStorage.setItem(k,l)}catch(e){}btns()}
var s=null;try{s=localStorage.getItem(k)}catch(e){}var q=(location.search.match(/lang=(ko|en)/)||[])[1];
set(q||s||((navigator.language||'ko').toLowerCase().indexOf('ko')===0?'ko':'en'));
document.addEventListener('DOMContentLoaded',btns);
document.addEventListener('click',function(e){var b=e.target.closest('[data-set-lang]');if(b)set(b.getAttribute('data-set-lang'))});})();
