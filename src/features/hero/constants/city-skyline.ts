export const SKYLINE_LAYERS = [
  {
    identifier: "far",
    className: "anim-city-far opacity-55",
    outline:
      "M0 160V95H65V60H115V105H180V45H245V110H310V70H390V115H455V52H530V100H610V65H685V118H760V42H835V108H910V75H985V112H1065V48H1145V102H1220V68H1300V105H1375V58H1440V160H0Z",
    windowSize: { width: 4, height: 5 },
    windows: [
      { left: 82, top: 75, isWarm: false, opacity: 0.5 },
      { left: 195, top: 62, isWarm: true, opacity: 0.45 },
      { left: 472, top: 68, isWarm: false, opacity: 0.5 },
      { left: 780, top: 58, isWarm: true, opacity: 0.5 },
      { left: 1084, top: 64, isWarm: false, opacity: 0.45 },
    ],
  },
  {
    identifier: "near",
    className: "anim-city-near opacity-90",
    outline:
      "M0 160V118H45V88H92V125H145V72H205V120H270V92H335V128H410V78H475V122H548V95H622V130H700V80H772V126H850V90H925V124H1000V68H1072V120H1150V86H1225V126H1295V76H1365V118H1440V160H0Z",
    windowSize: { width: 5, height: 6 },
    windows: [
      { left: 160, top: 88, isWarm: true, opacity: 0.8 },
      { left: 174, top: 88, isWarm: false, opacity: 0.65 },
      { left: 160, top: 102, isWarm: false, opacity: 0.7 },
      { left: 425, top: 92, isWarm: true, opacity: 0.75 },
      { left: 440, top: 104, isWarm: false, opacity: 0.6 },
      { left: 718, top: 96, isWarm: false, opacity: 0.75 },
      { left: 734, top: 96, isWarm: true, opacity: 0.7 },
      { left: 1018, top: 84, isWarm: true, opacity: 0.8 },
      { left: 1034, top: 98, isWarm: false, opacity: 0.7 },
      { left: 1312, top: 90, isWarm: true, opacity: 0.75 },
      { left: 1328, top: 104, isWarm: false, opacity: 0.65 },
    ],
  },
] as const;
