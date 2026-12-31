  /* 场景注册表：把各主题包合成一张角色表，并约定轮演时的转场 */

  const SCENES = [OCEAN_PACK, SKY_PACK, WEATHER_PACK, BRIDGE_PACK];
  const SCENE_IDS = ['ocean', 'sky', 'weather', 'all', 'bridge'];
  const SCENE_LABELS = { ocean: '海洋', sky: '长空', weather: '天象', all: '全部轮演', bridge: '转场' };
  // 全部轮演：海 →（鲲鹏）→ 天 → 天象 →（雨落成海）→ 海
  const TOUR = [{ scene: 'ocean', then: 'kunpeng' }, { scene: 'sky', then: null }, { scene: 'weather', then: 'rainsea' }];
  const TOUR_SHOWS = 3;

  const PACK = {
    ...OCEAN_PACK,
    names: Object.assign({}, ...SCENES.map((s) => s.names)),
    acts: Object.assign({}, ...SCENES.map((s) => s.acts)),
  };
  const sceneRoster = (id) => {
    const pack = SCENES.find((s) => s.id === id);
    return pack ? Object.keys(pack.acts) : Object.keys(PACK.acts).filter((k) => !BRIDGE_PACK.acts[k]);
  };
  const sceneOf = (creature) => (SCENES.find((s) => s.acts[creature]) || OCEAN_PACK).id;
