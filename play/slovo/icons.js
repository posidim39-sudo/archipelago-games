// Slovo Vnutri 3.3 — hand-defined lake trail emblems, no fonts.
const I=(()=>{
 const frame=(body,name)=>'<svg aria-hidden="true" focusable="false" class="trail trail-'+name+'" viewBox="0 0 32 32" fill="none" stroke="#103954" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>';
 const p=(d,c='#ffce61')=>'<path d="'+d+'" fill="'+c+'"/>',line=d=>'<path d="'+d+'"/>',o=(x,y,r,c='#fff6d8')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',sea='#70e6d3',ice='#e9fffa',blue='#429cb1',orange='#f39244',gold='#ffce61',navy='#103954',
 shine=p('M16 1 Q18 13 29 16 Q18 18 16 31 Q13 18 3 16 Q13 14 16 1Z',gold)+p('M16 9 19 16 16 22 13 16Z',ice),
 coin=o(16,16,14,orange)+o(15,14,12,gold)+p('M6 19 13 9 17 15 20 12 25 19Z',ice)+line('M10 22h10'),
 bolt=p('M19 1 4 19 13 19 10 31 28 11 19 11 23 1Z')+line('M11 16 17 9'),
 diamond=p('M16 2 28 13 16 30 4 13Z',sea)+p('M4 13 16 9 28 13 16 15Z',ice),
 note=p('M12 5 28 2 28 22 24 22 24 10 15 12 15 25 11 25Z',sea)+o(9,24,5,gold)+o(22,21,5,gold),
 bird=p('M2 14 10 12 21 3 18 12 30 14 19 19 16 28 12 23 6 25 9 18Z',ice)+p('M12 17 25 15 14 21Z',sea),
 sprout=p('M6 24 Q3 9 27 3 Q28 26 6 24Z',sea)+line('M3 29 20 11M11 21 11 16M14 18 20 18')
 const shapes={
 Menu:p('M4 6 27 4 29 27 6 29Z',sea)+p('M7 3H25V25H7Z',ice)+line('M11 9H21M11 14H21M11 19H17')+p('M19 2H24V9L21.5 7 19 9Z'),
 Gift:p('M4 13H28V29H4Z',sea)+p('M2 10H30V16H2Z',ice)+p('M14 10Q2 8 7 3Q13 0 16 10Q20 0 25 3Q29 9 18 10H19V29H13V10Z'),
 ShoppingBag:p('M4 10Q16 6 28 10L30 28Q16 31 2 28Z',sea)+line('M10 12V8C10 -1 22 -1 22 8V12')+p('M6 25 13 15 18 21 22 17 27 25Z',ice),
 ChevronLeft:p('M23 2 6 16 23 30 27 24 17 16 27 8Z',sea),
 ChevronRight:p('M9 2 26 16 9 30 5 24 15 16 5 8Z',sea),
 Delete:p('M2 16 11 5H30V27H11Z',ice)+line('M15 11 24 21M15 21 24 11'),
 Lightbulb:p('M9 21C9 17 4 17 4 11C4 -2 28 -2 28 11C28 17 23 17 23 21Z')+p('M10 22H22L20 28 16 30 12 28Z',sea)+line('M16 21V15L12 11M16 15 20 11'),
 Scissors:p('M11 21 26 2Q30 9 14 23Z',ice)+p('M21 21 5 2Q2 9 18 23Z',ice)+o(9,24,6,sea)+o(23,24,6,sea)+o(9,24,2,navy)+o(23,24,2,navy)+o(16,15,2,gold),
 Brain:p('M3 23 10 7 23 9 28 24 16 17Z',blue)+line('M10 7 16 17 23 9')+o(10,7,5,ice)+o(23,9,5,sea)+o(5,23,4,sea)+o(27,24,4,ice)+o(16,17,5,gold),
 CheckCheck:p('M4 3H22V27H4Z',ice)+line('M9 9H17M9 14H15')+p('M9 21 13 17 18 21 27 10 31 15 18 30Z',sea),
 Zap:bolt,KeyRound:o(10,11,9,gold)+o(10,11,4,navy)+p('M13 18 18 13 30 25 24 31 21 28 23 26 21 24 19 26 16 23 18 21Z'),
 Play:p('M6 3 29 16 6 29Z',sea),Crown:p('M2 7 10 14 16 3 22 14 30 7 26 26H6Z')+o(16,19,3,sea)+line('M7 23H25'),
 Ticket:p('M2 7H30V13Q23 16 30 19V25H2V19Q9 16 2 13Z',sea)+line('M20 9V12M20 15V17M20 20V23'),
 Coin:coin,Coins:coin,Note:note,Leaf:sprout,Shine:shine,Crystal:diamond,Blitz:bird,
 Check:o(16,16,14,sea)+p('M6 16 10 12 14 16 22 7 26 11 14 25Z',ice),
 Compass:o(16,16,14,gold)+o(16,16,11,ice)+p('M23 7 19 19 9 25 13 13Z',sea)+p('M23 7 19 19 13 13Z',orange)
 };
 return Object.fromEntries(Object.entries(shapes).map(([k,v])=>[k,frame(v,k)]));
})();