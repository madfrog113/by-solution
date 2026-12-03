// Illustrative export connections, not live shipments or customer locations.
export const hubs={
 suzhou:{point:[120.5853,31.2989],ko:'쑤저우',en:'Suzhou',zh:'苏州'},
 nantong:{point:[120.8943,31.9802],ko:'난퉁',en:'Nantong',zh:'南通'},
 shanghai:{point:[121.4737,31.2304],ko:'상하이',en:'Shanghai',zh:'上海'},
 nanjing:{point:[118.7969,32.0603],ko:'난징',en:'Nanjing',zh:'南京'},
 korea:{point:[126.978,37.5665],ko:'한국',en:'Korea',zh:'韩国'},
 vietnam:{point:[105.8342,21.0278],ko:'베트남',en:'Vietnam',zh:'越南'},
 thailand:{point:[100.5018,13.7563],ko:'태국',en:'Thailand',zh:'泰国'},
 japan:{point:[139.6917,35.6895],ko:'일본',en:'Japan',zh:'日本'},
 europe:{point:[2.3522,48.8566],ko:'유럽으로',en:'To Europe',zh:'前往欧洲'},
 america:{point:[-118.2437,34.0522],ko:'미국으로',en:'To the US',zh:'前往美国'}
};
export const connections=[
 ['suzhou','korea','asia'],['nantong','vietnam','asia'],['shanghai','japan','asia'],['nanjing','thailand','asia'],
 ['nanjing','europe','global'],['shanghai','america','global']
];
