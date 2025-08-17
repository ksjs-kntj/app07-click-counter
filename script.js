let count = 0;

const countEl = document.getElementById('count'); // <p id="count">
const btnEl = document.getElementById('btn');     // <button id="btn">カウントアップ
const resetEl = document.getElementById('reset'); // <button id="reset">リセット


//////////////////////
// カウントアップボタンが押されたら
//////////////////////

btnEl.addEventListener('click', () => {
  // カウントが1ずつ増える。
  count ++;

  // 画面に最新のカウント数を表示する
  countEl.textContent = count;
});


//////////////////////
// リセットボタンが押されたら
//////////////////////

resetEl.addEventListener('click', () => {
  // カウントを0に戻す
  count = 0;

  // 画面の数字も0に更新する
  countEl.textContent = count;
});