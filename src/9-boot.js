// 自動測試用（只在網址帶 ?sim 或 ?flow 時開放；?flow 照常跑遊戲迴圈）
if (SIM || /[?&]flow\b/.test(location.search)) window.__sim = {
  get buttons() { return buttons; }, get state() { return state; }, get CH() { return CH; }, get FOG() { return FOG; },
  owlScout, owlUpgrade, owlReady, owlUpCost, fogAt, OWL_LV, OWL_UP, chFirst,
  newGame: (lv, d) => { newGame(lv, d); state = 'play'; }, get G() { return G; }, update, updateFx, send, castSpell, spellReady, setRoute,
  UNIT, TOWER, SPELL, BAL, DIFF, LEVELS, loadLevel, get SLOTS() { return SLOTS; }, get ROUTES() { return ROUTES; }, routeLen, pathAt, tstat, render,
  setState: s => { state = s; }, playStory: (lines, i) => { playStory(lines, goLevels); story.idx = i || 0; }, STORIES, ENDING, INTRO, ENDING10, INTRO10, toastTick, showHelp: v => { showHelp = v; },
  setSel: i => { save.sel = i; }, setAim: a => { aim = a; },
  get save() { return save; },
  get rest() { return rest; }, get modal() { return modal; }, get note() { return note; }, resting, cheatsOn, parseSaveFile, freshSave,
  UPGRADES, ITEMS, SPELL_IDS, spellStat, pointsLeft, totalStars, endGame,
  GEAR, gearOf, gearOwned, gearBonus, goldSet, ACHIEVEMENTS, achvDone, achvVal, achvClaimable, checkAchv, spellCd, owlLv,
  setShopTab: (i, s) => { shopTab = i; if (s) styleTab = s; },
};
loadLevel(0);
resize();
setMusic('title');
requestAnimationFrame(frame);
})();
</script>
</body>
</html>
