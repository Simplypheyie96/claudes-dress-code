const {COLORS}=(()=>{
// Written by tools/make-palettes.mjs. Change the recipe there, not here.

                                                                                                                
                                                                                                                                           
                                                                             

const COLORS                     = [
  {
    id: 'cherry',
    name: 'Cherry',
    light: {
      anchors: {
        'surface-0': '#fdd6d7',
        'surface-1': '#ffdfe0',
        'surface-2': '#fef7f7',
        'text-primary': '#2e1819',
        'text-secondary': '#593c3d',
        'text-muted': '#715153'
      },
      accent: '#c41942',
      pops: [
        '#e5b14e',
        '#c8a7ff',
        '#27d5ce'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#280d10',
        'surface-1': '#321316',
        'surface-2': '#3a191c',
        'surface-3': '#431e21',
        'text-primary': '#f6e9e9',
        'text-secondary': '#d5c2c2',
        'text-muted': '#b8a1a2'
      },
      accent: '#f56b7a',
      pops: [
        '#d4a13c',
        '#b997f0',
        '#0dc4be'
      ]
    }
  },
  {
    id: 'brick',
    name: 'Brick',
    light: {
      anchors: {
        'surface-0': '#f0dcd6',
        'surface-1': '#f7e3dd',
        'surface-2': '#fdf8f6',
        'text-primary': '#281c19',
        'text-secondary': '#50413c',
        'text-muted': '#675752'
      },
      accent: '#9b462c',
      pops: [
        '#cabe51',
        '#e39deb',
        '#2ed0ec'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#21130f',
        'surface-1': '#291a15',
        'surface-2': '#31201b',
        'surface-3': '#382620',
        'text-primary': '#f2ebe9',
        'text-secondary': '#cfc5c2',
        'text-muted': '#b0a5a1'
      },
      accent: '#d27f66',
      pops: [
        '#baae3f',
        '#d28eda',
        '#0ebfdb'
      ]
    }
  },
  {
    id: 'coral',
    name: 'Coral',
    light: {
      anchors: {
        'surface-0': '#ffd5cb',
        'surface-1': '#ffdfd7',
        'surface-2': '#fef7f6',
        'text-primary': '#301812',
        'text-secondary': '#5c3c34',
        'text-muted': '#735149'
      },
      accent: '#e85433',
      pops: [
        '#cfbc4f',
        '#de9fef',
        '#28d1e7'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#2a0d07',
        'surface-1': '#34130b',
        'surface-2': '#3d1810',
        'surface-3': '#451d15',
        'text-primary': '#f7e9e6',
        'text-secondary': '#d7c2bd',
        'text-muted': '#baa19c'
      },
      accent: '#fd8e74',
      pops: [
        '#bfac3d',
        '#ce8fdf',
        '#0fc0d5'
      ]
    }
  },
  {
    id: 'tangerine',
    name: 'Tangerine',
    light: {
      anchors: {
        'surface-0': '#ffddc6',
        'surface-1': '#ffe5d4',
        'surface-2': '#fff8f3',
        'text-primary': '#2c1b0f',
        'text-secondary': '#563f30',
        'text-muted': '#6d5545'
      },
      accent: '#e97904',
      pops: [
        '#b0c762',
        '#f298d5',
        '#4fc9fe'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#261103',
        'surface-1': '#2f1706',
        'surface-2': '#371d0a',
        'surface-3': '#3f230e',
        'text-primary': '#f5ebe4',
        'text-secondary': '#d3c4bb',
        'text-muted': '#b5a499'
      },
      accent: '#ff9b52',
      pops: [
        '#a0b751',
        '#e189c5',
        '#3bb9ed'
      ]
    }
  },
  {
    id: 'honey',
    name: 'Honey',
    light: {
      anchors: {
        'surface-0': '#ffe5c0',
        'surface-1': '#ffebcd',
        'surface-2': '#fef8ef',
        'text-primary': '#2a1d07',
        'text-secondary': '#534227',
        'text-muted': '#6a583c'
      },
      accent: '#e7a203',
      pops: [
        '#87d082',
        '#fe96b3',
        '#88bffe'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#221400',
        'surface-1': '#2b1a00',
        'surface-2': '#332100',
        'surface-3': '#3b2600',
        'text-primary': '#f3ece1',
        'text-secondary': '#d0c6b6',
        'text-muted': '#b2a693'
      },
      accent: '#f6b84d',
      pops: [
        '#77c073',
        '#ee86a3',
        '#6caefb'
      ]
    }
  },
  {
    id: 'lemon',
    name: 'Lemon',
    light: {
      anchors: {
        'surface-0': '#f6f2d3',
        'surface-1': '#f9f4d6',
        'surface-2': '#fcfaec',
        'text-primary': '#251f00',
        'text-secondary': '#4d461a',
        'text-muted': '#635c30'
      },
      accent: '#ecd219',
      pops: [
        '#5ad5a6',
        '#fe9b93',
        '#a6b5ff'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#1c1700',
        'surface-1': '#241e00',
        'surface-2': '#2b2500',
        'surface-3': '#322b00',
        'text-primary': '#f0eddd',
        'text-secondary': '#ccc8b1',
        'text-muted': '#ada98c'
      },
      accent: '#f7e04f',
      pops: [
        '#47c496',
        '#f28881',
        '#93a3fc'
      ]
    }
  },
  {
    id: 'lime',
    name: 'Lime',
    light: {
      anchors: {
        'surface-0': '#dbf0c3',
        'surface-1': '#e0f5c8',
        'surface-2': '#f6fbf1',
        'text-primary': '#19230c',
        'text-secondary': '#3d4a2d',
        'text-muted': '#536042'
      },
      accent: '#84bc04',
      pops: [
        '#25d4d1',
        '#fba267',
        '#cba6fe'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#101b00',
        'surface-1': '#162302',
        'surface-2': '#1c2a05',
        'surface-3': '#213108',
        'text-primary': '#e9efe3',
        'text-secondary': '#c2cbba',
        'text-muted': '#a2ac97'
      },
      accent: '#a8e051',
      pops: [
        '#07c3c1',
        '#ea9258',
        '#bb96ee'
      ]
    }
  },
  {
    id: 'fern',
    name: 'Fern',
    light: {
      anchors: {
        'surface-0': '#d2e7d9',
        'surface-1': '#d9eee0',
        'surface-2': '#f5fbf7',
        'text-primary': '#15231b',
        'text-secondary': '#394a3f',
        'text-muted': '#4e6055'
      },
      accent: '#2e7d55',
      pops: [
        '#41ccf7',
        '#e3b24d',
        '#ec9ade'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#0a1b12',
        'surface-1': '#102318',
        'surface-2': '#152a1e',
        'surface-3': '#1a3124',
        'text-primary': '#e8efea',
        'text-secondary': '#c0cac4',
        'text-muted': '#9faba3'
      },
      accent: '#69c090',
      pops: [
        '#28bce6',
        '#d2a23b',
        '#db8bce'
      ]
    }
  },
  {
    id: 'mint',
    name: 'Mint',
    light: {
      anchors: {
        'surface-0': '#c5e9dc',
        'surface-1': '#ccf0e4',
        'surface-2': '#f2fcf8',
        'text-primary': '#0b251d',
        'text-secondary': '#2e4c42',
        'text-muted': '#436258'
      },
      accent: '#1b9579',
      pops: [
        '#65c6ff',
        '#d2ba4e',
        '#f797cb'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#001d15',
        'surface-1': '#00251b',
        'surface-2': '#002c22',
        'surface-3': '#023328',
        'text-primary': '#e4f0ec',
        'text-secondary': '#bbccc6',
        'text-muted': '#99ada6'
      },
      accent: '#88e7c9',
      pops: [
        '#4bb6f2',
        '#c2aa3c',
        '#e688bb'
      ]
    }
  },
  {
    id: 'teal',
    name: 'Teal',
    light: {
      anchors: {
        'surface-0': '#b1e2e2',
        'surface-1': '#bde9e9',
        'surface-2': '#f2fbfb',
        'text-primary': '#0d2324',
        'text-secondary': '#274343',
        'text-muted': '#3b5757'
      },
      accent: '#037879',
      pops: [
        '#94bbff',
        '#aec763',
        '#ff98a7'
      ],
      card: '#9bd8d8'
    },
    dark: {
      anchors: {
        'surface-0': '#001c1c',
        'surface-1': '#012424',
        'surface-2': '#042b2b',
        'surface-3': '#073232',
        'text-primary': '#e5efef',
        'text-secondary': '#bbcbcb',
        'text-muted': '#99acac'
      },
      accent: '#50bebf',
      pops: [
        '#7baafd',
        '#9fb753',
        '#f08696'
      ]
    }
  },
  {
    id: 'sky',
    name: 'Sky',
    light: {
      anchors: {
        'surface-0': '#b2dff7',
        'surface-1': '#bde6fc',
        'surface-2': '#f4fafe',
        'text-primary': '#0e222c',
        'text-secondary': '#29414d',
        'text-muted': '#3d5562'
      },
      accent: '#028cbc',
      pops: [
        '#c3aafe',
        '#6bd399',
        '#fe9f6f'
      ],
      card: '#9cd3f1'
    },
    dark: {
      anchors: {
        'surface-0': '#011a26',
        'surface-1': '#04212f',
        'surface-2': '#082837',
        'surface-3': '#0b2f3f',
        'text-primary': '#e5eff4',
        'text-secondary': '#bccad2',
        'text-muted': '#9aabb4'
      },
      accent: '#77c9f3',
      pops: [
        '#b498f3',
        '#5ac389',
        '#ed8f60'
      ]
    }
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    light: {
      anchors: {
        'surface-0': '#c5d8fb',
        'surface-1': '#cfe0fe',
        'surface-2': '#f6f9ff',
        'text-primary': '#171f2e',
        'text-secondary': '#333d51',
        'text-muted': '#465166'
      },
      accent: '#1256d8',
      pops: [
        '#e79ce6',
        '#2ed5c8',
        '#e9af50'
      ],
      card: '#b0cbfc'
    },
    dark: {
      anchors: {
        'surface-0': '#0d1729',
        'surface-1': '#131e32',
        'surface-2': '#18243b',
        'surface-3': '#1d2b43',
        'text-primary': '#e8edf6',
        'text-secondary': '#c1c8d4',
        'text-muted': '#a0a8b7'
      },
      accent: '#6a9cfb',
      pops: [
        '#d68cd5',
        '#0cc4b8',
        '#d89f3e'
      ]
    }
  },
  {
    id: 'navy',
    name: 'Navy',
    light: {
      anchors: {
        'surface-0': '#cbd7f6',
        'surface-1': '#d3dffb',
        'surface-2': '#f7f9fe',
        'text-primary': '#1b1f29',
        'text-secondary': '#373d4a',
        'text-muted': '#4b515f'
      },
      accent: '#23367b',
      pops: [
        '#ec9ade',
        '#25d4d1',
        '#e3b24d'
      ],
      card: '#bacaf3'
    },
    dark: {
      anchors: {
        'surface-0': '#0d152e',
        'surface-1': '#131c38',
        'surface-2': '#182341',
        'surface-3': '#1d294a',
        'text-primary': '#eaedf3',
        'text-secondary': '#c4c7d0',
        'text-muted': '#a3a8b2'
      },
      accent: '#8ca3de',
      pops: [
        '#db8bce',
        '#07c3c1',
        '#d2a23b'
      ]
    }
  },
  {
    id: 'lavender',
    name: 'Lavender',
    light: {
      anchors: {
        'surface-0': '#d9d2f6',
        'surface-1': '#e1dafb',
        'surface-2': '#f9f8fe',
        'text-primary': '#201c2d',
        'text-secondary': '#3e394f',
        'text-muted': '#524d64'
      },
      accent: '#866ec5',
      pops: [
        '#fe96b7',
        '#3bcdf4',
        '#c0c257'
      ],
      card: '#cdc3f2'
    },
    dark: {
      anchors: {
        'surface-0': '#191327',
        'surface-1': '#201a30',
        'surface-2': '#262039',
        'surface-3': '#2d2641',
        'text-primary': '#edebf5',
        'text-secondary': '#c8c5d3',
        'text-muted': '#a8a5b5'
      },
      accent: '#c5b4fb',
      pops: [
        '#ed86a7',
        '#1ebde3',
        '#b0b246'
      ]
    }
  },
  {
    id: 'grape',
    name: 'Grape',
    light: {
      anchors: {
        'surface-0': '#e0cff5',
        'surface-1': '#e6d7fa',
        'surface-2': '#faf8fe',
        'text-primary': '#231b2c',
        'text-secondary': '#42384e',
        'text-muted': '#564c62'
      },
      accent: '#792fb5',
      pops: [
        '#ff98a8',
        '#4fc9fe',
        '#b0c762'
      ],
      card: '#d5bff1'
    },
    dark: {
      anchors: {
        'surface-0': '#1c1226',
        'surface-1': '#23182f',
        'surface-2': '#2a1e38',
        'surface-3': '#31243f',
        'text-primary': '#efebf4',
        'text-secondary': '#cac4d2',
        'text-muted': '#aba4b4'
      },
      accent: '#bc88f4',
      pops: [
        '#f08698',
        '#3bb9ed',
        '#a0b751'
      ]
    }
  },
  {
    id: 'plum',
    name: 'Plum',
    light: {
      anchors: {
        'surface-0': '#eccde4',
        'surface-1': '#f2d5ea',
        'surface-2': '#fdf7fb',
        'text-primary': '#271a24',
        'text-secondary': '#483744',
        'text-muted': '#5d4b58'
      },
      accent: '#78276b',
      pops: [
        '#ff9e7b',
        '#93bcff',
        '#79d28d'
      ],
      card: '#e4bcda'
    },
    dark: {
      anchors: {
        'surface-0': '#21111d',
        'surface-1': '#291725',
        'surface-2': '#311d2c',
        'surface-3': '#382333',
        'text-primary': '#f2eaf0',
        'text-secondary': '#cec4cb',
        'text-muted': '#b0a3ad'
      },
      accent: '#d381c2',
      pops: [
        '#f08d6a',
        '#7aabfc',
        '#69c27e'
      ]
    }
  },
  {
    id: 'rose',
    name: 'Rose',
    light: {
      anchors: {
        'surface-0': '#fad4dd',
        'surface-1': '#fedde5',
        'surface-2': '#fff7f8',
        'text-primary': '#2c181e',
        'text-secondary': '#573c43',
        'text-muted': '#6e5259'
      },
      accent: '#d53f77',
      pops: [
        '#f2a957',
        '#b5afff',
        '#41d5b9'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#260e16',
        'surface-1': '#2f141c',
        'surface-2': '#381a23',
        'surface-3': '#401f29',
        'text-primary': '#f5e9ec',
        'text-secondary': '#d3c2c6',
        'text-muted': '#b6a2a6'
      },
      accent: '#fb93b1',
      pops: [
        '#e19947',
        '#a69df8',
        '#27c5a9'
      ]
    }
  },
  {
    id: 'cocoa',
    name: 'Cocoa',
    light: {
      anchors: {
        'surface-0': '#e9ddd6',
        'surface-1': '#f0e4dd',
        'surface-2': '#fcf8f6',
        'text-primary': '#251d19',
        'text-secondary': '#4d433d',
        'text-muted': '#635852'
      },
      accent: '#653c22',
      pops: [
        '#b5c55e',
        '#f099d9',
        '#49cbfb'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#1e150f',
        'surface-1': '#261b15',
        'surface-2': '#2e221b',
        'surface-3': '#352820',
        'text-primary': '#f0ece9',
        'text-secondary': '#ccc6c2',
        'text-muted': '#aea6a1'
      },
      accent: '#c9997c',
      pops: [
        '#a5b54e',
        '#df8ac9',
        '#33baea'
      ]
    }
  },
  {
    id: 'sand',
    name: 'Sand',
    light: {
      anchors: {
        'surface-0': '#e6e0d1',
        'surface-1': '#eee7d8',
        'surface-2': '#fbf9f4',
        'text-primary': '#241f13',
        'text-secondary': '#4b4435',
        'text-muted': '#625a4a'
      },
      accent: '#826f48',
      pops: [
        '#79d28d',
        '#ff98a8',
        '#93bcff'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#1d1607',
        'surface-1': '#251d0c',
        'surface-2': '#2c2411',
        'surface-3': '#332a16',
        'text-primary': '#efece6',
        'text-secondary': '#cbc7be',
        'text-muted': '#aca79c'
      },
      accent: '#d6c298',
      pops: [
        '#69c27e',
        '#f08698',
        '#7aabfc'
      ]
    }
  },
  {
    id: 'ink',
    name: 'Ink',
    light: {
      anchors: {
        'surface-0': '#e2e2e4',
        'surface-1': '#e8e9ea',
        'surface-2': '#f9f9fa',
        'text-primary': '#1e1f21',
        'text-secondary': '#444547',
        'text-muted': '#5a5b5d'
      },
      accent: '#2b2e33',
      pops: [
        '#e99be2',
        '#29d5cd',
        '#e6b14e'
      ]
    },
    dark: {
      anchors: {
        'surface-0': '#161719',
        'surface-1': '#1d1e20',
        'surface-2': '#232527',
        'surface-3': '#292b2e',
        'text-primary': '#ecedee',
        'text-secondary': '#c6c7c9',
        'text-muted': '#a7a8a9'
      },
      accent: '#d5d7dd',
      pops: [
        '#d98cd2',
        '#10c4bc',
        '#d5a13c'
      ]
    }
  }
]

return {COLORS}})()
const {dice,mix,cardOf,names,INKS,star4,PATTERNS,draw}=(()=>{
// Every box edge. Each is one drawing stretched over the whole box, so 100vw and 100vh are its real size.
// Colours come only from the chosen palette, as names that switch with light and dark inside the drawing.

                                                 

const n1 = (n        ) => Math.round(n * 10) / 10
const dice = (seed        ) => { let a = (seed * 2654435761) >>> 0 || 1; return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; a >>>= 0; return a / 4294967296 } }
const lum = (h        ) => [1, 3, 5].reduce((s, i, k) => s + ([0.2126, 0.7152, 0.0722][k]          ) * (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2, 0)
const gap = (a        , b        ) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05)

const mix = (a        , b        , t        )               => `#${[1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')}`
/** What fills a box. The app wants its light cards nearly white, so by day the box takes as much of the colour as still leaves faint words easy to read. */
const cardOf = ({ anchors, accent, card: chosen }       , isLight         ) => {
  if (chosen) return chosen                
  const card = anchors['surface-2']                
  for (let t = isLight ? 0.28 : 0; t > 0; t -= 0.02) if (gap(mix(card, accent, t), anchors['text-muted']) >= 4.7) return mix(card, accent, t)
  return card
}

const names = (shade       , paper        ) => {
  const { anchors, accent, pops } = shade
  const card = cardOf(shade, paper === 0), ink = anchors['text-primary']
  // `on` is whichever reads better on the accent colour: the card or the ink.
  const on = gap(card, accent) > gap(ink, accent) ? card : ink
  return `--page:${anchors['surface-0']};--panel:${anchors['surface-1']};--card:${card};--ink:${ink};--soft:${anchors['text-secondary']};--accent:${accent};--on:${on};--p0:${pops[0]};--p1:${pops[1]};--p2:${pops[2]};--paper:${paper}`
}

                                                                                                                                                                                                 
const INKS       = { page: 'var(--page)', panel: 'var(--panel)', card: 'var(--card)', ink: 'var(--ink)', soft: 'var(--soft)', accent: 'var(--accent)', on: 'var(--on)', pops: ['var(--p0)', 'var(--p1)', 'var(--p2)'], paper: 'var(--paper)', isSmall: false }

// `trim` is the part of an edge that can move. On the newest reply it leaves the still picture and `rim.ts` draws it moving.
const svg = (style        , body        , trim = '') => ({ style, body, trim })
/** Marks a decoration with the way it moves. In a still picture the mark does nothing. */
const live = (move        , seconds        , body        , delay = 0, origin = '0 0') => `<g class="live ${move}" style="animation-duration:${seconds}s;animation-delay:${-delay}s;transform-origin:${origin}">${body}</g>`
                                     
const at = (x        , y        , body        ) => `<g style="transform:translate(${x},${y})">${body}</g>`
const R = (px        ) => `calc(100vw - ${px}px)`
const B = (px        ) => `calc(100vh - ${px}px)`
// A rectangle held `i` px in from every side.
const box = (i        , rx        , attrs        , dx = 0, dy = 0) => `<rect style="x:${i + dx}px;y:${i + dy}px;width:calc(100vw - ${2 * i}px);height:calc(100vh - ${2 * i}px)" rx="${rx}" ${attrs}/>`
// The gap that fits a whole number of steps into a side.
const even = (span        , step        ) => `calc(${span}/max(1,round(down,tan(atan2(${span},${step}px)),1)))`
const wide = 'x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse"'
const own = 'x="-70" y="-70" width="140" height="140" filterUnits="userSpaceOnUse"'
const star4 = (r        , k = .16) => `M0 ${-r}Q${n1(r * k)} ${n1(-r * k)} ${r} 0Q${n1(r * k)} ${n1(r * k)} 0 ${r}Q${n1(-r * k)} ${n1(r * k)} ${-r} 0Q${n1(-r * k)} ${n1(-r * k)} 0 ${-r}Z`

const crayon = (c      )          => svg('', `<defs>
<filter id="w1" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="6" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="9" result="g"/><feDisplacementMap in="b" in2="g" scale="2" result="d"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 4.9" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
<filter id="w2" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="17" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="13" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="3" result="g"/><feDisplacementMap in="b" in2="g" scale="2" result="d"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 4.3" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></defs>`
  + box(17, 10, `fill="${c.ink}" filter="url(#w1)"`, 8, 8)
  + box(16, 11, `fill="none" stroke="${c.card}" stroke-width="9" filter="url(#w1)"`)
  + box(17, 9, `fill="${c.card}"`, 0, 0)
  + box(16, 10, `fill="none" stroke="${c.ink}" stroke-width="3.6" filter="url(#w1)"`)
  + box(16, 12, `fill="none" stroke="${c.ink}" stroke-width="2.4" stroke-opacity=".85" filter="url(#w2)"`),
  at('50vw', '15px', live('rock', 2.4, `<g transform="rotate(-3)"><path d="M-44-11L45-10 43-5 45 0 44 11-45 11-43 5-45 0Z" fill="${c.pops[0]}" fill-opacity=".82"/><path d="M-40-7H40M-41 6H39" stroke="${c.card}" stroke-opacity=".35" stroke-width="2"/></g>`))
  + at(R(27), '25px', live('wag', 1.6, `<g transform="rotate(10)"><path d="M0-17L5-6 17-5 8 3 11 15 0 9-11 15-8 3-17-5-5-6Z" fill="${c.card}"/><path d="M0-17L5-6 17-5 8 3 11 15 0 9-11 15-8 3-17-5-5-6Z" fill="${c.accent}" stroke="${c.ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M-8-2L3-9M-7 4L9-5M-6 10L7 2" stroke="${c.card}" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></g>`)))

const leafy = (c      )          => {
  const IN = 9, K = 26, span = (s        ) => `(100${s} - ${2 * K}px)`
  const run = (n        ) => Array.from({ length: n }, (_, i) => `<use href="#${i % 2 ? 'o' : 'l'}" style="--i:${i}"/>`).join('')
  const bloom = (x        , y        , ink        , delay = 0) => at(x, y, live('bloom', 3.2, `<g fill="${ink}">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="5" rx="4.6" ry="3.3" transform="rotate(${a - 18})"/>`).join('')}<circle r="2.5" fill="${c.card}"/></g>`, delay))
  return svg(`.s{x:${IN}px;y:${IN}px;width:calc(100vw - ${2 * IN}px);height:calc(100vh - ${2 * IN}px)}.h{--p:${even(span('vw'), 21)}}.v{--p:${even(span('vh'), 21)}}.h use{transform:translateX(calc(${K}px + var(--i)*var(--p)))}.v use{transform:translateY(calc(${K}px + var(--i)*var(--p))) rotate(90deg)}.b{transform:translateY(${B(IN)})}.r{transform:translateX(${R(IN)})}.cw{x:0;y:-20px;width:calc(100vw - ${K - 6}px);height:40px}.ch{x:-20px;y:0;width:40px;height:calc(100vh - ${K - 6}px)}`,
    `<defs><path id="l" d="M-5 0Q-2-6.5 6-7Q4 0-5 0Z"/><path id="o" d="M-5 0Q-2 6.5 6 7Q4 0-5 0Z"/><clipPath id="w"><rect class="cw"/></clipPath><clipPath id="t"><rect class="ch"/></clipPath></defs>
<rect class="s" rx="8" fill="${c.card}"/><rect class="s" rx="8" fill="${c.accent}" fill-opacity=".08" stroke="${c.accent}" stroke-width="1.5"/><g fill="${c.accent}"><g transform="translate(0 ${IN})"><g class="h" clip-path="url(#w)">${run(c.isSmall ? 12 : 90)}</g></g><g class="b"><g class="h" clip-path="url(#w)">${run(c.isSmall ? 12 : 90)}</g></g><g transform="translate(${IN} 0)"><g class="v" clip-path="url(#t)">${run(c.isSmall ? 8 : 240)}</g></g><g class="r"><g class="v" clip-path="url(#t)">${run(c.isSmall ? 8 : 240)}</g></g></g>`,
    bloom('10px', '10px', c.pops[0]) + bloom(R(10), '10px', c.pops[1], 1.3) + bloom('10px', B(10), c.pops[2], 2.6) + bloom(R(10), B(10), c.pops[0], 4))
}

const plain = (c      )          => svg('', box(1, 10, `fill="${c.card}"`) + box(1, 10, `fill="${c.accent}" fill-opacity=".08" stroke="${c.accent}" stroke-opacity=".6" stroke-width="1.25"`))

const manga = (c      )          => {
  // Dots that shrink away from the corner, as printed shading does.
  const tone = (n        , step        , ink        ) => { let o = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const r = 2.9 * (1 - (i + j) / n); if (r > .35) o += `<circle cx="${(i + (j % 2) / 2) * step}" cy="${j * step * .87}" r="${n1(r)}"/>` } return `<g fill="${ink}">${o}</g>` }
  const roll = dice(8)
  const lines = ['', '']
  for (let i = 0; i < 46; i++) { const y = roll() * 30, len = 22 + roll() * 62, w = .3 + roll() * 1.1; lines[i % 4 < 2 ? 0 : 1] += i % 2 ? `<path d="M0 ${n1(y - w)}L${n1(len)} ${n1(y)}L0 ${n1(y + w)}Z"/>` : `<path d="M100 ${n1(y - w)}L${n1(100 - len)} ${n1(y)}L100 ${n1(y + w)}Z"/>` }
  return svg('', `<defs><clipPath id="p"><rect style="x:3px;y:3px;width:calc(100vw - 6px);height:calc(100vh - 51px)"/></clipPath></defs>
<rect style="x:2px;y:2px;width:calc(100vw - 4px);height:calc(100vh - 49px)" fill="${c.card}"/>
<g clip-path="url(#p)">${at(R(4), '4px', `<g transform="scale(-1 1)">${tone(9, 6.4, c.accent)}</g>`)}${at('4px', B(50), `<g transform="scale(1 -1)">${tone(6, 6.4, c.ink)}</g>`)}</g>
<rect style="x:2px;y:2px;width:calc(100vw - 4px);height:calc(100vh - 49px)" fill="none" stroke="${c.ink}" stroke-width="3.5"/>
<rect style="x:2px;y:${B(39)};width:calc(100vw - 4px);height:37px" fill="${c.card}"/>
<rect style="x:2px;y:${B(39)};width:calc(100vw - 4px);height:37px" fill="${c.accent}" fill-opacity=".22"/>`,
    `<g style="transform:translate(2px,${B(39)}) scale(tan(atan2(calc(100vw - 4px),100px)),1.233)" fill="${c.ink}">${live('rush', 0.9, lines[0]          )}${live('rush', 0.9, lines[1]          , 0.9)}</g>
<rect style="x:2px;y:${B(39)};width:calc(100vw - 4px);height:37px" fill="none" stroke="${c.ink}" stroke-width="3.5"/>
${at('68vw', B(39), `<path d="M12-4H22L8 41H-2Z" fill="${c.page}"/><path d="M12-1.750L-1 38.750M22-1.750L9 38.750" stroke="${c.ink}" stroke-width="3.5"/>`)}`)
}

const cut = (c      )          => {
  const sheet = (i        , turn        , fill        ) => `<g style="transform-box:fill-box;transform-origin:center;transform:rotate(${turn}deg)" filter="url(#sh)">${box(i, 2, `fill="${fill}"`)}</g>`
  const alga = 'M0 0C-4-9-15-7-15-15C-15-22-7-23-5-17C-6-27 1-33 6-28C10-24 7-18 3-15C10-20 18-17 17-10C16-4 7-6 0 0Z'
  return svg('', `<defs><filter id="sh" ${wide}><feDropShadow dx="1" dy="2" stdDeviation="1.6" flood-color="#000" flood-opacity=".22"/></filter></defs>`
    + sheet(10, .55, c.pops[1]) + sheet(13, -.6, c.accent) + sheet(20, .1, c.card),
    `<defs><filter id="so" ${own}><feDropShadow dx="1" dy="2" stdDeviation="1.6" flood-color="#000" flood-opacity=".22"/></filter></defs>`
    + at(R(26), B(10), live('sway', 2.6, `<g filter="url(#so)"><path d="${alga}" fill="${c.pops[0]}" transform="scale(1.25) rotate(-14)"/></g>`))
    + at(R(52), B(8), live('sway', 2.1, `<g filter="url(#so)"><path d="${alga}" fill="${c.pops[2]}" transform="scale(.85) rotate(-34)"/></g>`, 1.4))
    + at('24px', '15px', live('wag', 2.8, `<g filter="url(#so)"><path d="M-14-6L-3-13 9-10 15 1 6 11-8 9Z" fill="${c.pops[2]}"/><circle cx="17" cy="-4" r="7" fill="${c.pops[0]}"/></g>`)))
}

const wash = (c      )          => svg('', `<defs>
<filter id="e1" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="4" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="20" result="d"/><feGaussianBlur in="d" stdDeviation=".5"/></filter>
<filter id="e2" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="4" seed="21" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="26" result="d"/><feGaussianBlur in="d" stdDeviation="1"/></filter>
<filter id="e3" ${wide}><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="4" seed="6" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="20" result="d"/><feGaussianBlur in="d" stdDeviation="5"/></filter>
<radialGradient id="q0"><stop offset="0" stop-color="${c.pops[0]}" stop-opacity=".1"/><stop offset=".78" stop-color="${c.pops[0]}" stop-opacity=".45"/><stop offset=".95" stop-color="${c.pops[0]}" stop-opacity=".7"/><stop offset="1" stop-color="${c.pops[0]}" stop-opacity="0"/></radialGradient>
<radialGradient id="q1"><stop offset="0" stop-color="${c.pops[1]}" stop-opacity=".12"/><stop offset=".8" stop-color="${c.pops[1]}" stop-opacity=".4"/><stop offset=".95" stop-color="${c.pops[1]}" stop-opacity=".65"/><stop offset="1" stop-color="${c.pops[1]}" stop-opacity="0"/></radialGradient></defs>`
  + box(12, 14, `fill="${c.card}" filter="url(#e1)"`)
  + `<g filter="url(#e2)"><circle style="cx:${R(26)};cy:24px" r="25" fill="url(#q0)"/><circle style="cx:26px;cy:${B(24)}" r="22" fill="url(#q1)"/></g>`
  + box(12, 14, `fill="${c.accent}" fill-opacity=".1" filter="url(#e1)"`)
  + box(14, 14, `fill="none" stroke="${c.accent}" stroke-opacity=".38" stroke-width="13" filter="url(#e3)"`)
  + box(12, 14, `fill="none" stroke="${c.accent}" stroke-opacity=".75" stroke-width="1.8" filter="url(#e1)"`),
  at(R(84), '15px', live('swell', 1.8, `<g fill="${c.pops[0]}" fill-opacity=".6"><circle r="2.6"/><circle cx="-10" cy="6" r="1.4"/><circle cx="-17" cy="-2" r="1.9"/></g>`))
  + at('80px', B(15), live('swell', 2.2, `<g fill="${c.pops[1]}" fill-opacity=".6"><circle r="2.3"/><circle cx="9" cy="-5" r="1.3"/><circle cx="17" cy="1" r="1.8"/></g>`, 1)))

const stitch = (c      )          => {
  const dash = (p        ) => `stroke-dasharray:calc(${p}*.62) calc(${p}*.38)`
  const h = even('(100vw - 56px)', 13), v = even('(100vh - 56px)', 13)
  return svg('', `<defs><pattern id="k" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H5M0 2.500H5" stroke="${c.ink}" stroke-opacity=".09" stroke-width="1"/></pattern><filter id="sh" ${wide}><feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#000" flood-opacity=".25"/></filter></defs>`
    + `<g filter="url(#sh)">${box(5, 20, `fill="${c.accent}"`)}</g>` + box(5, 20, 'fill="url(#k)"') + box(22, 7, `fill="${c.card}"`),
    `<defs><filter id="so" ${own}><feDropShadow dx="0" dy="1.5" stdDeviation="1.5" flood-color="#000" flood-opacity=".3"/></filter><clipPath id="hc"><rect style="x:0;y:-4px;width:calc(100vw - 56px);height:8px"/></clipPath><clipPath id="vc"><rect style="x:-4px;y:0;width:8px;height:calc(100vh - 56px)"/></clipPath></defs>`
    + `<g stroke="${c.on}" stroke-opacity=".9" stroke-width="2.6" stroke-linecap="round" fill="none">`
    + ([['28px', '13.5px', 0], ['28px', B(13.5), 0], ['13.5px', '28px', 1], [R(13.5), '28px', 1]]                              ).map(([x, y, up]) =>
      `<g style="transform:translate(${x},${y});--p:${up ? v : h}"><path class="live thread" d="${up ? 'M0 2V20000' : 'M2 0H9000'}" clip-path="url(#${up ? 'vc' : 'hc'})" style="${dash('var(--p)')}"/></g>`).join('')
    + `</g>`
    + ([['13.5px', '13.5px'], [R(13.5), '13.5px'], ['13.5px', B(13.5)], [R(13.5), B(13.5)]]                      ).map(([x, y]) => at(x, y, `<path d="M-3.500-3.500L3.500 3.500M3.500-3.500L-3.500 3.500" stroke="${c.pops[0]}" stroke-width="2.6" stroke-linecap="round"/>`)).join('')
    + at(R(40), '20px', live('twist', 2.4, `<g filter="url(#so)"><circle r="12" fill="${c.pops[0]}"/></g><circle r="8.5" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1.5"/><g fill="#000" fill-opacity=".5"><circle cx="-3" cy="-3" r="1.5"/><circle cx="3" cy="-3" r="1.5"/><circle cx="-3" cy="3" r="1.5"/><circle cx="3" cy="3" r="1.5"/></g><path d="M-3-3L3 3M3-3L-3 3" stroke="${c.on}" stroke-width="1.3"/>`)))
}

const talk = (c      )          => {
  const corner = (x        , y        , sx        , sy        ) => at(x, y, `<g transform="scale(${sx} ${sy})"><path d="M0 0H20L16 4H9Q9 9 4 9V16L0 20Z" fill="${c.pops[0]}"/>${live('swell', 1.2, `<path d="M12 7L16 11 12 15 8 11Z" fill="${c.pops[0]}"/>`, sx + sy === 0 ? 1.2 : 0, '12px 11px')}</g>`)
  return svg('', `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c.accent}" stop-opacity=".07"/><stop offset="1" stop-color="${c.accent}" stop-opacity=".24"/></linearGradient></defs>
<g style="transform:translateY(12px)">
<rect style="x:3px;y:0;width:calc(100vw - 6px);height:calc(100vh - 15px)" rx="5" fill="${c.card}"/><rect style="x:3px;y:0;width:calc(100vw - 6px);height:calc(100vh - 15px)" rx="5" fill="url(#g)" stroke="${c.accent}" stroke-width="3"/>
<rect style="x:9px;y:6px;width:calc(100vw - 18px);height:calc(100vh - 27px)" rx="2" fill="none" stroke="${c.pops[0]}" stroke-width="1.25"/></g>`,
    corner('3px', '12px', 1, 1) + corner(R(3), '12px', -1, 1) + corner('3px', B(3), 1, -1) + corner(R(3), B(3), -1, -1)
    + at('34px', '1px', live('bob', 2, `<path d="M10 0H104L114 12 104 24H10L0 12Z" fill="${c.accent}"/><path d="M12.500 3H101.500L109 12 101.500 21H12.500L5 12Z" fill="none" stroke="${c.on}" stroke-opacity=".7"/><path d="M15 9L18 12 15 15 12 12ZM99 9L102 12 99 15 96 12Z" fill="${c.on}"/><text x="57" y="16.300" text-anchor="middle" font-family="Georgia,serif" font-size="12.500" letter-spacing="1.2" fill="${c.on}">CLAUDE</text>`))
    + at(R(36), B(24), live('nudge', 0.6, `<path d="M-9-6L-3 0-9 6M-1-6L5 0-1 6" fill="none" stroke="${c.accent}" stroke-width="3"/>`)))
}

const pixel = (c      )          => {
  const P = 4
  const r = (x        , y        , fill        ) => `<rect style="x:${x}px;y:${y}px;width:calc(100vw - ${2 * x}px);height:calc(100vh - ${2 * y}px)" fill="${fill}"/>`
  const shape = (i        , fill        ) => r(i + 2 * P, i, fill) + r(i + P, i + P, fill) + r(i, i + 2 * P, fill)
  const art = (rows                   , ink                        , s = 3) => rows.map((row, y) => [...row].map((v, x) => v === ' ' ? '' : `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${ink[v]}"/>`).join('')).join('')
  const heart = [' ## ## ', '#oo#oo#', '#owooo#', '#ooooo#', ' #ooo# ', '  #o#  ', '   #   ']
  const hearts = [0, 1, 2].map(i => `<g transform="translate(${i * 25} 0)">${live('beat', 0.7, art(heart, { '#': c.ink, o: i < 2 ? c.accent : c.panel, w: c.card }), i * 0.35)}</g>`).join('')
  return svg('', `<g shape-rendering="crispEdges">${shape(0, c.ink)}${shape(P, c.accent)}<g>${shape(P * 2, c.ink)}${shape(P * 3, c.card)}</g>`
    + `<rect style="x:20px;y:${B(16)};width:calc(100vw - 40px);height:4px" fill="${c.accent}" fill-opacity=".3"/></g>`,
    `<g shape-rendering="crispEdges">` + at(R(104), '4px', `<rect x="-6" y="-4" width="83" height="29" fill="${c.card}"/><rect x="-6" y="-4" width="4" height="29" fill="${c.ink}"/><rect x="73" y="-4" width="4" height="29" fill="${c.ink}"/><rect x="-6" y="25" width="83" height="4" fill="${c.ink}"/><rect x="-6" y="-4" width="83" height="4" fill="${c.ink}"/><g transform="translate(-1 2)">${hearts}</g>`)
    + at(R(42), B(34), live('beat', 0.5, art(['#######', ' ##### ', '  ###  ', '   #   '], { '#': c.accent }))) + `</g>`)
}

const neon = (c      )          => {
  const L = 30
  const corner = (x        , y        , sx        , sy        ) => at(x, y, `<path transform="scale(${sx} ${sy})" d="M0 ${L}V10L10 0H${L + 14}"/>`)
  const four = corner('8px', '8px', 1, 1) + corner(R(8), '8px', -1, 1) + corner('8px', B(8), 1, -1) + corner(R(8), B(8), -1, -1)
  const ticks = Array.from({ length: 9 }, (_, i) => `<rect x="${i * 7}" width="4" height="7" fill-opacity="${i < 6 ? 1 : .28}" class="live load" style="animation-delay:${n1(i * 0.16 - 3)}s"/>`).join('')
  return svg('.f{clip-path:polygon(18px 8px,calc(100% - 18px) 8px,calc(100% - 8px) 18px,calc(100% - 8px) calc(100% - 18px),calc(100% - 18px) calc(100% - 8px),18px calc(100% - 8px),8px calc(100% - 18px),8px 18px)}',
    `<defs><filter id="gl" ${wide}><feGaussianBlur stdDeviation="4.5"/></filter><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.accent}" stop-opacity=".16"/><stop offset=".5" stop-color="${c.accent}" stop-opacity=".03"/><stop offset="1" stop-color="${c.pops[1]}" stop-opacity=".18"/></linearGradient></defs>
<rect width="100%" height="100%" class="f" fill="${c.card}"/><rect width="100%" height="100%" class="f" fill="url(#g)"/>
<rect style="x:54px;y:7.5px;width:calc(100vw - 108px);height:1px" fill="${c.accent}" fill-opacity=".4"/><rect style="x:54px;y:${B(8.5)};width:calc(100vw - 108px);height:1px" fill="${c.pops[1]}" fill-opacity=".5"/><rect style="x:7.5px;y:40px;width:1px;height:calc(100vh - 80px)" fill="${c.accent}" fill-opacity=".4"/><rect style="x:${R(8.5)};y:40px;width:1px;height:calc(100vh - 80px)" fill="${c.pops[1]}" fill-opacity=".5"/>
<g fill="none" stroke="${c.accent}" stroke-width="5" filter="url(#gl)" opacity=".85">${four}</g><g fill="none" stroke="${c.accent}" stroke-width="2.5" stroke-linecap="square">${four}</g>`,
    at(R(118), '15px', `<g fill="${c.accent}">${ticks}</g>`) + at('24px', B(20), `<g fill="${c.pops[1]}">${[0, 8, 16].map((x, i) => `<path class="live load" style="animation-delay:${n1(i * 0.3 - 3)}s" d="M${x} 0L${x + 5} 5 ${x} 10Z"/>`).join('')}</g>`))
}

const card = (c      )          => {
  const star = 'M0-6L1.800-2 6-1.700 2.800 1.200 3.800 5.400 0 3-3.800 5.400-2.800 1.200-6-1.700-1.800-2Z'
  return svg('', `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c.accent}"/><stop offset=".2" stop-color="${c.pops[0]}"/><stop offset=".34" stop-color="${c.card}"/><stop offset=".44" stop-color="${c.accent}"/><stop offset=".62" stop-color="${c.pops[1]}"/><stop offset=".74" stop-color="${c.card}"/><stop offset=".84" stop-color="${c.pops[2]}"/><stop offset="1" stop-color="${c.accent}"/></linearGradient><filter id="sh" ${wide}><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".25"/></filter></defs>
<g filter="url(#sh)">${box(5, 16, `fill="url(#g)"`)}</g>` + box(5.5, 15.5, `fill="none" stroke="${c.ink}" stroke-opacity=".5"`)
    + box(14, 8, `fill="${c.card}" stroke="${c.ink}" stroke-opacity=".55" stroke-width="1.5"`) + box(18, 5, `fill="none" stroke="${c.accent}" stroke-opacity=".45"`),
    at(R(20), '20px', `<circle r="13" fill="${c.accent}" stroke="${c.card}" stroke-width="2.5"/><circle r="14.500" fill="none" stroke="${c.ink}" stroke-opacity=".55" stroke-width="1.200"/>${live('twist', 2.2, `<path d="${star4(8, .22)}" fill="${c.on}"/>`)}`)
    + at('50vw', B(14), `<rect x="-34" y="-9" width="68" height="18" rx="9" fill="${c.card}" stroke="${c.ink}" stroke-opacity=".55" stroke-width="1.500"/><g fill="${c.accent}">${[-17, 0, 17].map((x, i) => `<g transform="translate(${x} 0)">${live('pip', 1.1, `<path d="${star}"/>`, 2.2 - i * 0.35)}</g>`).join('')}</g>`))
}

const sparkle = (c      )          => {
  const glint = (x        , y        , r        , ink        , o = 1) => `<g transform="translate(${x} ${y})">${live('pip', 1 + r / 14, `<path d="${star4(r, .07)}" fill="${ink}" fill-opacity="${o}"/>`, n1(-x / 16))}</g>`
  const bubble = (x        , y        , r        , ink        ) => live('bob', 1.8, `<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}" fill-opacity=".16" stroke="${ink}" stroke-opacity=".5" stroke-width=".9"/>`, r / 3)
  const group = `${bubble(-30, 12, 8, c.pops[1])}${bubble(-12, 34, 5, c.accent)}${bubble(-50, 5, 4, c.accent)}${glint(-13, 13, 19, c.accent)}${glint(-41, 17, 8, c.pops[1])}${glint(-10, 46, 7, c.pops[1])}${glint(-61, 8, 5, c.accent)}${glint(-25, 28, 4, c.accent, .8)}`
  return svg('', `<defs><radialGradient id="g"><stop stop-color="${c.accent}" stop-opacity=".32"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient><clipPath id="b">${box(10, 20, '')}</clipPath></defs>`
    + box(10, 20, `fill="${c.card}"`) + `<g clip-path="url(#b)"><circle style="cx:${R(12)};cy:12px" r="120" fill="url(#g)"/><circle style="cx:12px;cy:${B(12)}" r="110" fill="url(#g)"/></g>`
    + box(10, 20, `fill="none" stroke="${c.accent}" stroke-width="1.4"`) + box(14.5, 16, `fill="none" stroke="${c.accent}" stroke-opacity=".4" stroke-width=".8"`),
    at(R(6), '6px', group) + at('6px', B(6), `<g transform="scale(-.85)">${group}</g>`))
}

const notebook = (c      )          => svg(`.h{--p:${even('(100vw - 52px)', 22)}}.h>g{transform:translateX(calc(26px + var(--i)*var(--p)))}.cw{x:0;y:0;width:calc(100vw - 14px);height:60px}`,
  `<defs><filter id="sh" ${wide}><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".2"/></filter><pattern id="l" width="10" height="24" patternUnits="userSpaceOnUse" y="48"><path d="M0 .500H10" stroke="${c.accent}" stroke-opacity=".5"/></pattern><linearGradient id="f"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="m"><rect style="x:6px;y:0;width:26px;height:100vh" fill="url(#f)"/><g style="transform:translateX(100vw) scaleX(-1)"><rect style="x:6px;y:0;width:26px;height:100vh" fill="url(#f)"/></g></mask></defs>
<g filter="url(#sh)"><rect style="x:9px;y:16px;width:calc(100vw - 18px);height:calc(100vh - 20px)" rx="5" fill="${c.panel}"/><rect style="x:6px;y:12px;width:calc(100vw - 12px);height:calc(100vh - 20px)" rx="5" fill="${c.card}"/></g>
<g mask="url(#m)"><rect style="x:6px;y:48px;width:calc(100vw - 12px);height:calc(100vh - 62px)" fill="url(#l)"/></g>
<rect style="x:6px;y:12px;width:calc(100vw - 12px);height:calc(100vh - 20px)" rx="5" fill="none" stroke="${c.accent}" stroke-opacity=".55"/>` + at(R(6), B(8), `<path d="M1 1V-24L-24 1Z" fill="${c.page}"/>`),
  `<defs><path id="r" d="M-1.800 25V7Q-1.800 3 1 3T3.800 7V11" fill="none" stroke="${c.soft}" stroke-width="2.200" stroke-linecap="round"/><g id="q"><circle cy="25" r="4" fill="${c.page}"/><circle cy="25" r="4" fill="none" stroke="${c.ink}" stroke-opacity=".3"/></g><clipPath id="w"><rect class="cw"/></clipPath></defs><g class="h" clip-path="url(#w)">${Array.from({ length: c.isSmall ? 10 : 90 }, (_, i) => `<g style="--i:${i}"><use href="#q"/>${live('wag', 1.4, '<use href="#r"/>', n1(9 - i * 0.12), '0 25px')}</g>`).join('')}</g>`
  + at(R(6), B(8), live('curl', 1.8, `<path d="M0-23L-23 0Q-19-13-22-21Q-10-18 0-23Z" fill="${c.accent}" fill-opacity=".85"/>`, 0, '-11px -11px')))

const stamp = (c      )          => {
  const run = (n        ) => Array.from({ length: n }, (_, i) => `<use href="#o" style="--i:${i}"/>`).join('')
  return svg(`.h{--p:${even('(100vw - 12px)', 13)}}.v{--p:${even('(100vh - 12px)', 13)}}.h use{transform:translateX(calc(6px + var(--i)*var(--p)))}.v use{transform:translateY(calc(6px + var(--i)*var(--p)))}`,
    `<defs><circle id="o" r="3.900"/><mask id="m"><rect style="x:6px;y:6px;width:calc(100vw - 12px);height:calc(100vh - 12px)" fill="#fff"/><g fill="#000"><g transform="translate(0 6)"><g class="h">${run(c.isSmall ? 18 : 130)}</g></g><g style="transform:translateY(${B(6)})"><g class="h">${run(c.isSmall ? 18 : 130)}</g></g><g transform="translate(6 0)"><g class="v">${run(c.isSmall ? 12 : 400)}</g></g><g style="transform:translateX(${R(6)})"><g class="v">${run(c.isSmall ? 12 : 400)}</g></g></g></mask><filter id="sh" ${wide}><feDropShadow dx="0" dy="1.500" stdDeviation="1.500" flood-color="#000" flood-opacity=".28"/></filter></defs>
<g filter="url(#sh)"><g mask="url(#m)"><rect width="100%" height="100%" fill="${c.card}"/><rect width="100%" height="100%" fill="${c.ink}" fill-opacity="${c.paper}"/></g></g>` + box(17, 2, `fill="${c.card}"`) + box(17, 2, `fill="${c.accent}" fill-opacity=".09" stroke="${c.accent}" stroke-width="1.750"`) + box(21, 1, `fill="none" stroke="${c.accent}" stroke-opacity=".45" stroke-width=".8"`),
    at(R(48), B(46), live('press', 4, `<g fill="none" stroke="${c.ink}" stroke-opacity=".42" stroke-width="1.600" transform="rotate(-12)"><circle r="21"/><circle r="14.500"/><path d="M-9 0H9M-6-5H6M-6 5H6"/><path d="M-24-10q-8-5-16 0t-16 0-16 0M-24-3q-8-5-16 0t-16 0-16 0M-24 4q-8-5-16 0t-16 0-16 0"/></g>`)))
}

const tape = (c      )          => {
  const strip = (x        , y        , turn        , a        , b        , dots         ) => at(x, y, live('rock', dots ? 2.2 : 2.8, `<g transform="rotate(${turn}) scale(.8)"><path d="M-38-10L-35-7-38-4-35-1-38 2-35 5-38 10H38L35 7 38 4 35 1 38-2 35-5 38-10Z" fill="${a}" fill-opacity=".86"/>${dots ? [-27, -15, -3, 9, 21].map((q, i) => `<circle cx="${q + 2}" cy="${i % 2 ? 4 : -4}" r="2.300" fill="${b}" fill-opacity=".85"/>`).join('') : [-28, -16, -4, 8, 20].map(q => `<path d="M${q} 10L${q + 8}-10H${q + 13}L${q + 5} 10Z" fill="${b}" fill-opacity=".5"/>`).join('')}</g>`, turn > 0 ? 1.5 : 0))
  return svg('', `<defs><filter id="sh" ${wide}><feDropShadow dx="0" dy="2" stdDeviation="2.400" flood-color="#000" flood-opacity=".2"/></filter></defs><g filter="url(#sh)">${box(14, 2, `fill="${c.card}"`)}</g>` + box(14.5, 2, `fill="none" stroke="${c.accent}" stroke-opacity=".28"`),
    strip('32px', '25px', -32, c.accent, c.card, false) + strip(R(32), '25px', 32, c.pops[0], c.card, true) + strip(R(32), B(25), -32, c.accent, c.card, false) + strip('32px', B(25), 32, c.pops[1], c.card, true))
}

const drip = (c      )          => {
  const LONG = c.isSmall ? [34, 44, 34, 38, 48, 34] : [40, 54, 36, 47, 60, 38], sweet = [c.pops[0], c.pops[1], c.card, c.pops[2]]
  const crumb = (x        , y        , turn        , i        ) => `<path d="M-3 0H3" transform="translate(${x} ${y}) rotate(${turn})" stroke="${sweet[i % 4]}"/>`
  return svg(`.h{--p:${even('(100vw - 68px)', 42)}}.h>g{transform:translateX(calc(34px + var(--i)*var(--p)))}.cw{x:0;y:0;width:calc(100vw - 14px);height:90px}`,
    `<defs><clipPath id="t"><rect width="100%" height="21"/></clipPath></defs>`
    + box(7, 18, `fill="${c.card}"`) + box(7, 18, `fill="none" stroke="${c.accent}" stroke-width="2.500"`) + `<g clip-path="url(#t)">${box(5, 20, `fill="${c.accent}"`)}</g>`,
    `<defs>${LONG.map((y, i) => `<g id="d${i}"><path d="M-12 23C-9 26-9 29-9 35V${y + 2}A9 9 0 0 0 9 ${y + 2}V35C9 29 9 26 12 23Z" fill="#000" fill-opacity=".18"/><path d="M-21 20C-12 20-9 25-9 33V${y}A9 9 0 0 0 9 ${y}V33C9 25 12 20 21 20Z" fill="${c.accent}"/><path d="M-4.500 ${y - 9}V${y}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.600" stroke-linecap="round"/></g>`).join('')}
<g id="s0">${crumb(-12, 13, 30, 0) + crumb(4, 18, -40, 1) + crumb(1, 32, 70, 3)}</g><g id="s1">${crumb(-10, 18, -20, 2) + crumb(6, 12, 55, 3) + crumb(-1, 29, 15, 0)}</g>
<clipPath id="w"><rect class="cw"/></clipPath></defs>`
    + `<g class="h" clip-path="url(#w)" stroke-width="3" stroke-linecap="round">${Array.from({ length: c.isSmall ? 6 : 60 }, (_, i) => `<g style="--i:${i}">${live('ooze', 1.9 + (i % 5) * 0.3, `<use href="#d${i % 6}"/><use href="#s${i % 2}"/>`, (i * 7) % 5, '0 20px')}</g>`).join('')}</g>`
    + at(R(28), B(18), `<g stroke-width="3" stroke-linecap="round">${crumb(0, 0, 25, 0) + crumb(-13, 1, -50, 1) + crumb(3, -12, 80, 3)}</g>`)
    + at('26px', B(18), `<g stroke-width="3" stroke-linecap="round">${crumb(0, 0, -30, 3) + crumb(13, 1, 40, 0)}</g>`))
}

                                                                                                                                   

/** `pad` is in points: the room each edge needs so it never touches the words. */
const PATTERNS                     = [
  { id: 'crayon', name: 'Crayon', draw: crayon, pad: [45, 45, 45] },
  { id: 'leafy', name: 'Leafy edge', draw: leafy, pad: [40, 40, 40] },
  { id: 'plain', name: 'Plain', draw: plain, pad: [25, 30, 25] },
  { id: 'manga', name: 'Manga ink', draw: manga, pad: [35, 40, 85] },
  { id: 'cut', name: 'Cut paper', draw: cut, pad: [45, 45, 50] },
  { id: 'wash', name: 'Watercolour', draw: wash, pad: [50, 50, 50] },
  { id: 'stitch', name: 'Stitched patch', draw: stitch, pad: [50, 50, 50] },
  { id: 'talk', name: 'Game talk box', draw: talk, pad: [50, 45, 50] },
  { id: 'pixel', name: 'Pixel', draw: pixel, pad: [50, 45, 50] },
  { id: 'neon', name: 'Neon corners', draw: neon, pad: [45, 45, 45] },
  { id: 'card', name: 'Trading card', draw: card, pad: [45, 45, 50] },
  { id: 'sparkle', name: 'Sparkle', draw: sparkle, pad: [50, 45, 50] },
  { id: 'notebook', name: 'Ruled notebook', draw: notebook, pad: [60, 45, 45] },
  { id: 'stamp', name: 'Postage stamp', draw: stamp, pad: [45, 50, 80] },
  { id: 'tape', name: 'Paper tape', draw: tape, pad: [55, 50, 55] },
  { id: 'drip', name: 'Sweet drip', draw: drip, pad: [85, 40, 45] },
]

/** One edge in one palette. A thumbnail has a size of its own; the real thing fills its box. `isLive` leaves out what `rim.ts` draws moving. */
const draw = (pattern         , color         , small                            , isLive = false) => {
  const { style, body, trim } = pattern.draw({ ...INKS, isSmall: small !== undefined })
  const [w, h] = small ?? ['100%', '100%']
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><style>:root{${names(color.light, 0)}}@media (prefers-color-scheme:dark){:root{${names(color.dark, 0.2)}}}${style}</style>${body}${isLive ? '' : trim}</svg>`
}

return {dice,mix,cardOf,names,INKS,star4,PATTERNS,draw}})()
const {moving,alive}=(()=>{
// How the little drawings move. A wave runs along the row, each one takes its turn for about a second, then all rest.
// Only the newest reply has a row.

const CYCLE = 7
const STEP = 0.24

// Each stands on 0 0, so it turns and stretches from its foot. The last word is where its turn ends, in percent.
const MOVES = {
  sway: '3%{transform:rotate(12deg)}7%{transform:rotate(-9deg)}11%{transform:rotate(4deg)}14%,to{transform:none}',
  swing: '3%{transform:rotate(14deg)}7%{transform:rotate(-11deg)}11%{transform:rotate(3deg)}14%,to{transform:none}',
  tip: '4%{transform:rotate(-14deg)}8%{transform:rotate(10deg)}12%,to{transform:none}',
  bob: '4%{transform:translateY(-7px)}8%{transform:translateY(1px)}11%,to{transform:none}',
  hop: '0%{transform:none}2%{transform:translateY(-3px)}4%{transform:translateY(-6px)}6%{transform:translateY(-3px)}8%{transform:none}10%{transform:translateY(-3px)}12%,to{transform:none}',
  pop: '3%{transform:scale(1.2)}6%{transform:scale(.94)}9%,to{transform:none}',
  jiggle: '3%{transform:scale(1.18,.76)}6%{transform:scale(.9,1.08)}9%{transform:scale(1.04,.97)}12%,to{transform:none}',
  wobble: '0%{transform:none}2%{transform:rotate(-9deg)}4%{transform:rotate(8deg)}6%{transform:rotate(-7deg)}8%{transform:rotate(5deg)}10%,to{transform:none}',
  turn: '5%{transform:scaleX(-1)}10%,to{transform:none}',
  twinkle: '4%{opacity:.35;transform:scale(.8)}8%{opacity:1;transform:scale(1.12)}12%,to{opacity:1;transform:none}',
  flicker: '2%{opacity:.35}5%{opacity:1}8%{opacity:.6}12%,to{opacity:1}',
}         

                                     

// These jump from pose to pose, as drawn frames do.
const FRAMES                  = ['hop', 'wobble']
// These turn about somewhere other than the foot: a snapshot hangs from its tape, the rest move about their middle.
const MIDDLES                                = { swing: -36, pop: -18, twinkle: -18 }

const moving = (move      ) =>
  `<style>.m{animation:m ${CYCLE}s ${FRAMES.includes(move) ? 'step-end' : 'cubic-bezier(.45,0,.55,1)'} infinite;transform-origin:0 ${MIDDLES[move] ?? 0}px}@keyframes m{${MOVES[move]}}@media (prefers-reduced-motion:reduce){.m{animation:none}}</style>`

const alive = (body        , place        ) => `<g class="m" style="animation-delay:${Math.round((1.5 + place * STEP) * 100) / 100}s">${body}</g>`

return {moving,alive}})()
const {GROW,GARDEN_ROW,gardenWidth,garden}=(()=>{
// Drawings for the box, worked out from a number so the same reply always gets the same plant.



const STEM = '#4a8f6a'
const LEAF = '#5aa87e'
const BLOOMS = ['#e08a9b', '#e0a63c', '#d9694f', '#9a7fc4']

const n1 = (n        ) => Math.round(n * 10) / 10

// A steady stream of 0-to-1 numbers for one seed.
const dice = (seed        ) => {
  let a = (seed * 2654435761) >>> 0 || 1
  return () => {
    a ^= a << 13
    a ^= a >>> 17
    a ^= a << 5
    a >>>= 0
    return a / 4294967296
  }
}

const leaf = (long        , wide        ) =>
  `M0 0Q${n1(long * 0.4)} ${n1(-wide)} ${n1(long)} 0Q${n1(long * 0.4)} ${n1(wide)} 0 0Z`

// Everything grows from its own root once, then rests.
const GROW = `<style>
.s{stroke-dasharray:1;animation:s .6s cubic-bezier(.45,.05,.35,1) both}
.g{animation:g .5s cubic-bezier(.23,1,.32,1) both}
@keyframes s{from{stroke-dashoffset:1}}
@keyframes g{from{transform:scale(0)}}
@media (prefers-reduced-motion:reduce){.s,.g{animation:none}}
</style>`

const part = (x        , y        , turn        , shape        , delay        ) =>
  `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(turn)})"><g class="g" style="animation-delay:${n1(delay * 10) / 10}s">${shape}</g></g>`

const stem = (d        , wide = 1.6) =>
  `<path class="s" pathLength="1" d="${d}" fill="none" stroke="${STEM}" stroke-width="${wide}" stroke-linecap="round"/>`

const CELL = 36
const GROUND = 50

const plant = (index        , x        ) => {
  const roll = dice(index * 31 + 5)
  const kind = Math.floor(roll() * 4)
  const tall = 26 + roll() * 14
  const lean = (roll() - 0.5) * 8
  const bloom = BLOOMS[Math.floor(roll() * 4)]
  const top = -tall
  const at = (t        ) => ({ x: x + lean * t * t, y: -tall * t })
  let out = stem(`M${n1(x)} 0Q${n1(x)} ${n1(-tall / 2)} ${n1(x + lean)} ${n1(top)}`)

  if (kind === 0) {
    // Fern: pairs of leaflets, shorter towards the tip.
    for (let t = 0.2; t < 0.98; t += 0.13) {
      const p = at(t)
      const long = 13 * (1.08 - t)
      for (const side of [-1, 1]) {
        out += part(p.x, p.y, side < 0 ? 205 : -25, `<path d="${leaf(long, 2.1)}" fill="${LEAF}"/>`, 0.2 + t * 0.4)
      }
    }
    return out
  }
  const low = at(0.32)
  out += part(low.x, low.y, -35, `<path d="${leaf(12, 3.6)}" fill="${LEAF}"/>`, 0.3)
  out += part(low.x, low.y + 3, 215, `<path d="${leaf(10, 3.2)}" fill="${LEAF}"/>`, 0.35)

  if (kind === 1) {
    // Daisy.
    let petals = ''
    for (let a = 0; a < 360; a += 45) petals += `<path d="${leaf(8, 2.9)}" fill="${bloom}" transform="rotate(${a})"/>`
    out += part(x + lean, top, 0, `${petals}<circle r="2.6" fill="#f6e3a6"/>`, 0.5)
  } else if (kind === 2) {
    // Berries on short twigs.
    for (const [t, side] of [[0.6, 1], [0.75, -1], [0.88, 1], [1, 0]]         ) {
      const p = at(t)
      out += part(p.x + side * 5, p.y - 1, 0, `<circle r="3" fill="${bloom}"/>`, 0.3 + t * 0.35)
    }
  } else {
    // Tulip.
    out += part(x + lean, top + 2, 0, `<path d="M0 0C-7 0-7-7-5.500-12L-2.300-8L0-13L2.300-8L5.500-12C7-7 7 0 0 0Z" fill="${bloom}"/>`, 0.5)
  }
  return out
}

const GARDEN_ROW = 16

const gardenWidth = (count        ) => Math.min(count, GARDEN_ROW) * CELL

/** One plant for each finished reply in the chat; the newest grows in at the end. */
const garden = (count        , isStill = false) => {
  const first = Math.max(1, count - GARDEN_ROW + 1)
  const wide = (count - first + 1) * CELL
  // Each plant is drawn around its own root, so it can sway from there.
  const stand = (body        , i        ) => `<g transform="translate(${(i - first + 0.5) * CELL} ${GROUND})">${isStill ? body : alive(body, i - first)}</g>`
  let old = ''
  // Only the newest one grows: the rest lose the classes that draw them in.
  for (let i = first; i < count; i++) old += stand(plant(i, 0).replaceAll(/ class="[sg]"| style="animation-delay:[^"]*"| pathLength="1"/g, ''), i)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} 52" width="${wide}" height="52">${GROW}${isStill ? '' : moving('sway')}${old}${stand(plant(count, 0), count)}</svg>`
}

return {GROW,GARDEN_ROW,gardenWidth,garden}})()
const {rowName,rowItem,rowWidth,row}=(()=>{
// The row of little drawings at the foot of the newest reply: one for each reply in the chat. Every box has a set of
// its own, in its own art style. Each drawing stands on y=0, up to 46 tall and 16 to either side.

                                          

                                         


                                       

const n1 = (n        ) => Math.round(n * 10) / 10
const CELL = 36
const LONGEST = GARDEN_ROW

                                                                 
                                                                                                           

const star5 = (r        , k = 0.45) =>
  `M${Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * k : r; return `${n1(q * Math.cos(a))} ${n1(q * Math.sin(a))}` }).join('L')}Z`
const HEART = 'M0 0C-6-6-15-11-15-19C-15-27-4-29 0-21C4-29 15-27 15-19C15-11 6-6 0 0Z'
const put = (x        , y        , body        , turn = 0) => `<g transform="translate(${x} ${y})${turn ? ` rotate(${n1(turn)})` : ''}">${body}</g>`
const tilt = (roll              , most        , body        ) => `<g transform="rotate(${n1((roll() - 0.5) * 2 * most)})">${body}</g>`
const shade = '<feDropShadow dx="0.6" dy="1.4" stdDeviation="1" flood-color="#000" flood-opacity=".28"/>'

// ---- crayon: scribbled in, then outlined
const doodle = (outline        , extra = '')       => (c, fill, roll) => {
  const k = [c.accent, ...c.pops].indexOf(fill)
  return tilt(roll, 4, `<g filter="url(#wax)"><path d="${outline}" fill="url(#k${k})"/><path d="${outline}${extra}" fill="none" stroke="${c.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`)
}

// ---- pixel
const SPRITES = [
  ['   ###   ', '  #ooo#  ', ' #owoow# ', '#oo#oo#o#', '#oo#oo#o#', '#ooooooo#', '#ooooooo#', '#ooooooo#', '#o#oo#oo#', ' # ## ## '],
  ['  #####  ', ' #oowoo# ', '#wooooow#', '#ooowooo#', '#ooooooo#', ' ####### ', '  #w#w#  ', '  #www#  ', '  #www#  ', '   ###   '],
  ['  ####   ', ' #oooo#  ', '#owwooo# ', '#owo#oo# ', '#ooo#oo# ', '#ooo#oo# ', '#ooo#oo# ', '#oooooo# ', ' #oooo#  ', '  ####   '],
  ['   ###   ', '   #w#   ', '   #w#   ', '  ## ##  ', ' #wwwww# ', '#ooooooo#', '#owooooo#', '#ooooooo#', ' #ooooo# ', '  #####  '],
  ['         ', '   ###   ', '  #ooo#  ', ' #owooo# ', ' #ooooo# ', '#oo#o#oo#', '#oo#o#oo#', '#ooooooo#', '#ooooooo#', ' ####### '],
]         
const sprite = (rows                   )       => (c, fill) => {
  const ink                         = { '#': c.ink, o: fill, w: c.card }
  return `<g shape-rendering="crispEdges" transform="translate(-13.500 -30)">${rows.map((row, y) =>
    [...row.matchAll(/(\S)\1*/g)].map(run => `<path d="M${run.index * 3} ${y * 3}h${run[0].length * 3}v3h-${run[0].length * 3}z" fill="${ink[run[1]          ]}"/>`).join('')).join('')}</g>`
}

// ---- trading card: cut stones
const gem = (edge        , light        , dark        , cuts        )       => (c, fill) =>
  `<path d="${edge}" fill="${fill}"/><path d="${light}" fill="#fff" fill-opacity=".5"/><path d="${dark}" fill="#000" fill-opacity=".2"/><path d="${cuts}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".9" stroke-linejoin="round"/><path d="${edge}" fill="none" stroke="${c.ink}" stroke-opacity=".6" stroke-width="1.300" stroke-linejoin="round"/>`

// ---- neon: towers of one skyline
const tower = (w        , h        , roof        )       => (c, fill, roll) => {
  const lit = Array.from({ length: Math.floor((h - 8) / 7) * 3 }, (_, i) => roll() < 0.6 ? `<rect x="${n1(-w / 2 + 4 + (i % 3) * ((w - 11) / 2))}" y="${-h + 6 + Math.floor(i / 3) * 7}" width="3" height="3"/>` : '').join('')
  const line = `<path d="M-18 0H${-w / 2}V${-h}${roof}H${w / 2}V0H18"/>`
  return `<g fill="none" stroke="${fill}" stroke-width="3" filter="url(#glow)" opacity=".8">${line}</g><g fill="none" stroke="${fill}" stroke-width="1.500">${line}</g><g fill="${fill}">${lit}</g>`
}

// ---- stamps and snapshots
const STAMPS = [
  (c      , f        ) => `<path d="M-10-7L-3-19 2-11 5-15 10-7Z" fill="${f}"/><path d="M-5.200-15.300L-3-19-.6-15.300-3-14Z" fill="${c.card}"/>`,
  (c      , f        ) => `<path d="M-1-23V-11H-9ZM1-20V-11H7Z" fill="${f}"/><path d="M-9-9.500H9L6-5.500H-6Z" fill="${c.ink}" fill-opacity=".7"/>`,
  (_      , f        ) => `<circle cy="-14" r="5" fill="${f}"/><path d="M0-24V-21.500M0-6.500V-4M-10-14H-7.500M7.500-14H10M-7-21L-5.300-19.300M7-21L5.300-19.300M-7-7L-5.300-8.700M7-7L5.300-8.700" stroke="${f}" stroke-width="1.500" stroke-linecap="round"/>`,
  (_      , f        ) => `<path d="M-10-15C-5-15-4-18-1-18C2-18 3-15 9-20C8-12 4-8-2-8C-5-8-7-10-7-12.500Z" fill="${f}"/><path d="M-2-14C0-20 3-23 7-24C6-19 4-15 1-13Z" fill="${f}" fill-opacity=".65"/>`,
  (c      , f        ) => `<rect x="-9" y="-20" width="18" height="12" rx="1" fill="${f}"/><path d="M-9-19.500L0-13 9-19.500" fill="none" stroke="${c.card}" stroke-width="1.500"/>`,
]
const SCENES = [
  (_      , f        ) => `<circle cx="4" cy="-22" r="4" fill="${f}"/><path d="M-10-16H10V-9H-10Z" fill="${f}" fill-opacity=".6"/>`,
  (_      , f        ) => `<path d="M-10-9L-4-22 1-14 4-18 10-9Z" fill="${f}"/><circle cx="5" cy="-24" r="2" fill="${f}" fill-opacity=".7"/>`,
  (_      , f        ) => `<path d="M-10-9V-12Q0-18 10-12V-9Z" fill="${f}" fill-opacity=".6"/><path d="M1-14V-19" stroke="${f}" stroke-width="1.500"/><circle cx="1" cy="-21.500" r="4" fill="${f}"/>`,
  (_      , f        ) => `<path d="M0-26A5 5 0 0 1 3-17L1-14.500H-1L-3-17A5 5 0 0 1 0-26Z" fill="${f}"/><rect x="-1.500" y="-13.500" width="3" height="2.500" fill="${f}"/>`,
]

const line = (d        , more = '')       => (c, fill, roll) =>
  tilt(roll, 5, `<g filter="url(#pen)" fill="none" stroke="${c.ink}" stroke-opacity=".85" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/>${more && `<path d="${more}" stroke="${fill}" stroke-width="2"/>`}</g>`)

const paper = (d        , more                      = () => '')       => (c, fill, roll) => tilt(roll, 5, `<g filter="url(#sh)"><path d="${d}" fill="${fill}"/></g>${more(c)}`)

const fruit = (body        , stalk        , leaf        )       => (c, fill) =>
  `<g filter="url(#wet)"><path d="${body}" fill="${fill}" fill-opacity=".38"/><path d="${body}" fill="url(#pool)" /><path d="${body}" fill="none" stroke="${fill}" stroke-opacity=".8" stroke-width="1.300"/><path d="${stalk}" fill="none" stroke="${c.accent}" stroke-opacity=".8" stroke-width="1.500" stroke-linecap="round"/><path d="${leaf}" fill="${c.accent}" fill-opacity=".55"/></g>`

const felt = (body        , seam        , top                      = () => '')       => (c, fill, roll) =>
  tilt(roll, 6, `<g filter="url(#sh)"><path d="${body}" fill="${fill}" stroke="${fill}" stroke-width="2" stroke-linejoin="round"/></g><path d="${seam}" fill="none" stroke="${c.card}" stroke-width="1.500" stroke-dasharray="3 2.400" stroke-linecap="round"/>${top(c)}`)

const prize = (body        , detail                                   , ink = '')       => (c, fill) =>
  `<path d="${body}" fill="${ink === 'accent' ? c.accent : fill}"/>${detail(c, fill)}<path d="${body}" fill="none" stroke="${c.ink}" stroke-width="1.700" stroke-linejoin="round"/>`

const ROWS                      = {
  drip: {
    name: 'sweets', move: 'jiggle',
    items: [
      // Lolly, cupcake, ring doughnut, ice cream, wrapped sweet, biscuit.
      (c, fill, roll) => tilt(roll, 8, `<path d="M0-14V-1" stroke="${c.soft}" stroke-width="2.600" stroke-linecap="round"/><circle cy="-25" r="12" fill="${fill}"/><path d="M0-25C0-29 6-29 6-24C6-18-5-17-7-24C-8-32 2-35 8-31" fill="none" stroke="${c.card}" stroke-width="2.400" stroke-linecap="round"/>`),
      (c, fill) => `<path d="M-10-14H10L7-1H-7Z" fill="${c.soft}"/><path d="M-4-13L-3-2M4-13L3-2" stroke="${c.card}" stroke-opacity=".6" stroke-width="1.600"/><path d="M-13-13C-17-20-10-23-9-23C-9-29-3-31 0-33C2-29 9-29 9-23C11-23 17-20 13-13Z" fill="${fill}"/><circle cy="-34" r="3.400" fill="${c.accent}"/><path d="M-5-19L-2-20M4-17L6-20M1-26L3-25" stroke="${c.card}" stroke-width="2" stroke-linecap="round"/>`,
      (c, fill) => `<path d="M14-15A14 14 0 1 1-14-15A14 14 0 1 1 14-15ZM5-15A5 5 0 1 0-5-15A5 5 0 1 0 5-15Z" fill="${fill}" fill-rule="evenodd"/><path d="M-9-18L-7-21M-1-25H2M8-20L10-17M7-9L9-11M-2-5H1M-10-11L-8-9" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`,
      (c, fill) => `<path d="M-8-18H8L0 0Z" fill="${c.soft}"/><path d="M-5-17L3-6M5-17L-3-6" stroke="${c.card}" stroke-opacity=".6" stroke-width="1.400"/><path d="M-11-17C-13-29-6-36 0-36C6-36 13-29 11-17C9-14 6-14 5-17C3-13-2-13-3-17C-5-14-9-14-11-17Z" fill="${fill}"/><path d="M-6-25Q-5-30 0-31" fill="none" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`,
      (c, fill, roll) => tilt(roll, 14, `<path d="M-8-15L-16-22V-8ZM8-15L16-22V-8Z" fill="${fill}" fill-opacity=".7"/><circle cy="-15" r="9" fill="${fill}"/><path d="M-4-20Q0-15-4-10M3-21Q7-15 3-9" fill="none" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`),
      (c, fill) => `<circle cy="-15" r="13.500" fill="${fill}" fill-opacity=".55"/><circle cy="-15" r="13.500" fill="none" stroke="${fill}" stroke-width="2"/><g fill="${c.ink}" fill-opacity=".75"><circle cx="-5" cy="-19" r="2.200"/><circle cx="4" cy="-21" r="1.800"/><circle cx="6" cy="-12" r="2.300"/><circle cx="-3" cy="-9" r="1.900"/></g>`,
    ],
  },
  crayon: {
    name: 'crayon doodles', move: 'wobble', scale: 0.88,
    defs: c => [c.accent, ...c.pops].map((ink, i) => `<pattern id="k${i}" width="4.200" height="4.200" patternUnits="userSpaceOnUse" patternTransform="rotate(${[38, -42, 52, 30][i]})"><rect width="4.200" height="3.100" fill="${ink}"/></pattern>`).join('') +
      '<filter id="wax" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="3" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="3.500" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="8" result="g"/><feDisplacementMap in="b" in2="g" scale="1.800"/></filter>',
    items: [
      doodle('M9-19A9 9 0 1 1-9-19A9 9 0 1 1 9-19Z', 'M0-32V-36M0-6V-2M-13-19H-17M13-19H17M-9-28L-12-31M9-28L12-31M-9-10L-12-7M9-10L12-7'),
      doodle('M-12-1V-19L0-32 12-19V-1Z', 'M-3-1V-11H4V-1'),
      doodle(HEART),
      doodle('M-15-11H15L9-1H-9Z', 'M0-11V-35L12-15H0M-3-30V-15H-11Z'),
      doodle('M0-37L11-23 0-6-11-23Z', 'M0-37V-6M-11-23H11M0-6Q6-4 2-1'),
      doodle(star5(16).replaceAll(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${n1(Number(y) - 17)}`)),
    ],
  },
  plain: {
    name: 'stacked pebbles', move: 'tip',
    items: [2, 3, 4, 3].map((high)       => (_, fill, roll) => {
      let y = 0, out = ''
      for (let i = 0; i < high; i++) {
        const w = 13 - i * 2.6 + roll() * 2, h = 4.6 - i * 0.5 + roll()
        out += `<ellipse cx="${n1((roll() - 0.5) * 4)}" cy="${n1(y - h)}" rx="${n1(w)}" ry="${n1(h)}" fill="${fill}" fill-opacity="${[0.75, 0.5, 0.9, 0.6][i]}"/>`
        y -= h * 2
      }
      return out
    }),
  },
  manga: {
    name: 'comic marks', move: 'pop',
    defs: c => `<pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2" cy="2" r="1.100" fill="${c.ink}"/></pattern>`,
    items: [
      (c, fill, roll) => tilt(roll, 10, `<path d="M0-38L4-27 13-33 10-22 18-18 9-14 13-4 3-9-1-1-5-9-14-5-9-14-18-19-9-22-12-32-4-27Z" fill="${fill}" stroke="${c.ink}" stroke-width="2.200" stroke-linejoin="round"/><path d="M0-27L2-21 8-22 5-17 8-12 2-13-1-8-3-13-9-12-6-17-9-22-3-21Z" fill="${c.card}"/>`),
      (c, fill) => `<path d="M5-38L-11-17H-2L-7-1 12-24H2L10-38Z" fill="${fill}" stroke="${c.ink}" stroke-width="2.200" stroke-linejoin="round"/>`,
      c => `<g fill="${c.ink}"><path d="M-10-37L-1-38-4-12H-7Z"/><path d="M4-37L13-35 7-11H4Z"/><circle cx="-5.500" cy="-5" r="3.400"/><circle cx="4.500" cy="-4.500" r="3.400"/></g>`,
      c => `<path d="M-12-6A7 7 0 0 1-11-19A9 9 0 0 1 5-24A8 8 0 0 1 13-12A5 5 0 0 1 9-5Z" fill="${c.card}"/><path d="M-12-6A7 7 0 0 1-11-19A9 9 0 0 1 5-24A8 8 0 0 1 13-12A5 5 0 0 1 9-5Z" fill="url(#dots)" fill-opacity=".45" stroke="${c.ink}" stroke-width="2.200" stroke-linejoin="round"/><path d="M-16-2H4M8-1H15" stroke="${c.ink}" stroke-width="1.800"/>`,
      (c, fill) => [[-9, -6, 1], [3, -12, 1.3], [11, -2, 0.8]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s}) rotate(16)" d="M0-17C5-9 6-6 6-4A6 6 0 0 1-6-4C-6-6-5-9 0-17Z" fill="${fill}" stroke="${c.ink}" stroke-width="1.900"/>`).join(''),
    ],
  },
  cut: {
    name: 'paper shapes', move: 'tip',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: [
      paper('M-1 0L-3-9-12-8-6-14-14-20-5-20-8-30 0-24 5-36 7-24 15-26 9-17 15-11 5-11 3 0Z'),
      paper('M-15-14L-2-24 9-15 16-22 15-5 8-11-3-3Z', c => `<circle cx="-6" cy="-15" r="1.800" fill="${c.card}"/>`),
      paper('M-2-32L4-31 5-22 12-12 9-2-2 0-11-4-12-13-5-22Z', c => `<path d="M4-31L13-36 11-28Z" fill="${c.accent}"/>`),
      paper('M-17-20L-5-16 3-33 8-17 17-14 7-9 1-2-6-9Z', c => `<path d="M-1-15L4-27 6-15Z" fill="${c.card}" fill-opacity=".45"/>`),
      paper('M5-34L-6-31-12-20-10-8 0-1 11-4 2-9-2-18 0-28Z', c => `<path d="${star4(5, 0.3)}" transform="translate(9 -21)" fill="${c.pops[1]}"/>`),
    ],
  },
  wash: {
    name: 'painted fruit', move: 'bob',
    defs: c => `<radialGradient id="pool" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${c.card}" stop-opacity=".6"/><stop offset=".55" stop-color="${c.card}" stop-opacity="0"/></radialGradient><filter id="wet" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d"/><feGaussianBlur in="d" stdDeviation=".35"/></filter>`,
    items: [
      fruit('M-1-7A7 7 0 1 1-15-7A7 7 0 1 1-1-7ZM15-10A7 7 0 1 1 1-10A7 7 0 1 1 15-10Z', 'M-8-14Q-5-28 5-35Q6-26 8-17', 'M5-35Q13-39 17-31Q9-29 5-35Z'),
      fruit('M-16-13C-13-24 9-27 13-16L17-13 13-9C9 1-12 1-16-13Z', 'M-13-19Q-16-23-14-26', 'M-14-26Q-6-34 0-27Q-7-23-14-26Z'),
      fruit('M0-31C5-31 5-25 6-20C8-15 13-13 13-8C13-2 7 0 0 0C-7 0-13-2-13-8C-13-13-8-15-6-20C-5-25-5-31 0-31Z', 'M0-31Q0-36 3-39', 'M2-37Q9-42 13-36Q7-33 2-37Z'),
      fruit('M-1-19A5 5 0 1 1-11-19A5 5 0 1 1-1-19ZM10-19A5 5 0 1 1 0-19A5 5 0 1 1 10-19ZM5-11A5 5 0 1 1-5-11A5 5 0 1 1 5-11ZM14-11A5 5 0 1 1 4-11A5 5 0 1 1 14-11ZM9-4A4.500 4.500 0 1 1 0-4A4.500 4.500 0 1 1 9-4Z', 'M0-24Q0-30 3-34', 'M1-28Q-9-37-14-27Q-6-22 1-28Z'),
    ],
  },
  stitch: {
    name: 'felt patches', move: 'tip',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: [
      felt(HEART.replace('M0 0', 'M0-2'), 'M0-6C-5-11-11-14-11-19C-11-24-3-25 0-17C3-25 11-24 11-19C11-14 5-11 0-6Z'),
      (c, fill) => `<g filter="url(#sh)"><circle cy="-15" r="14" fill="${fill}"/></g><circle cy="-15" r="10" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="1.600"/><path d="M-3.500-18.500L3.500-11.500M3.500-18.500L-3.500-11.500" stroke="${c.card}" stroke-width="2.200" stroke-linecap="round"/>`,
      (c, fill) => `<g filter="url(#sh)"><rect x="-11" y="-34" width="22" height="6" rx="2" fill="${c.soft}"/><rect x="-11" y="-7" width="22" height="6" rx="2" fill="${c.soft}"/><rect x="-8" y="-28" width="16" height="21" fill="${fill}"/></g><path d="M-8-24L8-26M-8-20L8-22M-8-16L8-18M-8-12L8-14M-8-8.500L8-10" stroke="${c.card}" stroke-opacity=".55" stroke-width="1.200"/><path d="M8-10Q17-10 14-4T17 0" fill="none" stroke="${fill}" stroke-width="1.500" stroke-linecap="round"/>`,
      felt(star5(16, 0.55).replaceAll(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${n1(Number(y) - 16)}`), star5(10.5, 0.55).replaceAll(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${n1(Number(y) - 16)}`)),
      felt('M-10-9V-24C-10-36 7-36 7-24V-19C9-24 16-22 14-17L7-9Z', 'M-6-13V-24C-6-31 3-31 3-24V-13Z', c => `<rect x="-12" y="-9" width="21" height="8" rx="2.500" fill="${c.soft}"/>`),
    ],
  },
  talk: {
    name: 'treasures', move: 'bob', scale: 0.9,
    items: [
      prize('M-4-36H4V-26C11-23 14-18 14-13C14-5 8-1 0-1C-8-1-14-5-14-13C-14-18-11-23-4-26Z', (c, fill) => `<path d="M-13-16C-8-13-4-19 1-16S9-14 13-16C15-6 8-1 0-1S-15-6-13-16Z" fill="#000" fill-opacity=".2"/><path d="M-9-17C-8-20-6-22-4-23" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/><rect x="-5.500" y="-40" width="11" height="5" rx="1.500" fill="${fill === c.accent ? c.pops[1] : c.accent}" stroke="${c.ink}" stroke-width="1.700"/>`),
      (c, fill) => `<g transform="rotate(35 0 -19)" stroke="${c.ink}" stroke-width="1.600" stroke-linejoin="round"><path d="M-3.500-11V-37L0-43 3.500-37V-11Z" fill="${c.panel}"/><path d="M0-39V-12" stroke-opacity=".4" stroke-width="1"/><rect x="-10" y="-12" width="20" height="4.500" rx="1.500" fill="${fill}"/><rect x="-2.200" y="-7.500" width="4.400" height="8" fill="${c.soft}"/><circle cy="2.500" r="3" fill="${fill}"/></g>`,
      prize('M0-37C5-33 10-32 14-32C15-16 11-6 0-1C-11-6-15-16-14-32C-10-32-5-33 0-37Z', c => `<path d="M0-37C5-33 10-32 14-32C15-16 11-6 0-1Z" fill="#000" fill-opacity=".18"/><path d="${star4(8, 0.25)}" transform="translate(0 -20)" fill="${c.card}"/>`),
      (c, fill) => `<g fill="none" stroke-linejoin="round"><path d="M0-22V-3M0-4H7M0-10H6" stroke="${c.ink}" stroke-width="6.500"/><circle cy="-29" r="7" stroke="${c.ink}" stroke-width="7"/><path d="M0-21V-3.500M0-4H6.500M0-10H5.500" stroke="${fill}" stroke-width="3.300"/><circle cy="-29" r="7" stroke="${fill}" stroke-width="3.800"/></g>`,
      prize('M-15-28L-7-18 0-33 7-18 15-28 12-3H-12Z', c => `<path d="M-12.500-9H12.500L12-3H-12Z" fill="#000" fill-opacity=".2"/><g fill="${c.card}" stroke="${c.ink}" stroke-width="1.300"><circle cy="-34" r="2.600"/><circle cx="-15" cy="-29" r="2.400"/><circle cx="15" cy="-29" r="2.400"/><circle cy="-14" r="2.600"/></g>`),
    ],
  },
  pixel: { name: 'pixel critters', move: 'hop', items: SPRITES.map(sprite) },
  neon: {
    name: 'city towers', move: 'flicker',
    defs: () => '<filter id="glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.200"/></filter>',
    items: [
      tower(24, 30, 'H0V-41V-30'),
      tower(20, 40, ''),
      tower(26, 22, 'V-27H-6V-31H6V-27H13V-22'),
      tower(22, 32, 'L11-41V-32'),
      tower(28, 18, 'A14 11 0 0 1 14-18'),
    ],
  },
  card: {
    name: 'gems', move: 'turn',
    items: [
      gem('M-9-30H9L16-20 0-1-16-20Z', 'M-9-30H0L-6-20H-16Z', 'M6-20H16L0-1Z', 'M-16-20H16M-9-30L-6-20 0-30 6-20 9-30M-6-20L0-1 6-20'),
      gem('M-7-36H7L12-31V-7L7-2H-7L-12-7V-31Z', 'M-7-36H7L4-30H-4L-7-27-12-31Z', 'M-7-2H7L4-8H-4ZM12-7L7-2 4-8 7-11Z', 'M-4-30H4L7-27V-11L4-8H-4L-7-11V-27ZM-4-30L-7-36M4-30L7-36M7-27L12-31M7-11L12-7M4-8L7-2M-4-8L-7-2M-7-11L-12-7M-7-27L-12-31'),
      gem('M0-39C7-28 13-21 13-14A13 13 0 0 1-13-14C-13-21-7-28 0-39Z', 'M0-39L-6-17-12-18C-11-24-6-30 0-39Z', 'M0-1L6-17 13-15A13 13 0 0 1 0-1Z', 'M0-39L-6-17 0-1 6-17 0-39M-12.500-17H12.500'),
      gem('M0-35L15-26V-10L0-1-15-10V-26Z', 'M0-35L-8-22-15-26Z', 'M15-10L0-1 8-13Z', 'M-8-22L0-26 8-22V-13L0-9-8-13ZM0-35V-26M15-26L8-22M15-10L8-13M0-1V-9M-15-10L-8-13M-15-26L-8-22'),
      gem('M0-41L11-22 0-1-11-22Z', 'M0-41L-4-22H-11Z', 'M4-22H11L0-1Z', 'M-11-22H11M0-41L-4-22 0-1 4-22Z'),
    ],
  },
  sparkle: {
    name: 'night sky', move: 'twinkle',
    defs: c => `<linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".65"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></linearGradient>`,
    items: [
      (c, fill) => `<path d="M6-37A15 15 0 1 0 13-13A12 12 0 0 1 6-37Z" fill="${fill}"/><path d="M6-37A15 15 0 1 0 13-13A12 12 0 0 1 6-37Z" fill="url(#sky)"/><path d="${star4(5, 0.1)}" transform="translate(10 -27)" fill="${c.pops[1]}"/>`,
      (c, fill) => `<circle cy="-20" r="10" fill="${fill}"/><circle cy="-20" r="10" fill="url(#sky)"/><path d="M-9.500-17C-17-13-18-10-14-10C-8-10 13-19 16-25C17-29 13-28 9.500-26" fill="none" stroke="${c.accent}" stroke-width="2" stroke-linecap="round"/>`,
      (c, fill) => `<path d="${star4(15, 0.08)}" transform="translate(-2 -21)" fill="${fill}"/><path d="${star4(6, 0.1)}" transform="translate(12 -34)" fill="${c.pops[1]}"/><path d="${star4(5, 0.1)}" transform="translate(11 -7)" fill="${c.accent}"/>`,
      (_, fill) => `<path d="${star5(8, 0.5)}" transform="translate(-7 -13) rotate(-12)" fill="${fill}"/><path d="M0-20L13-34M3-15L16-26M-3-23L6-36" stroke="${fill}" stroke-opacity=".6" stroke-width="1.700" stroke-linecap="round"/>`,
      (c, fill) => `<path d="M-13-9L-6-25 4-17 13-33" fill="none" stroke="${fill}" stroke-opacity=".6" stroke-width="1.200"/>${[[-13, -9, 3.5], [-6, -25, 5], [4, -17, 4], [13, -33, 6]].map(([x, y, r], i) => `<path d="${star4(r          , 0.25)}" transform="translate(${x} ${y})" fill="${i % 2 ? c.accent : fill}"/>`).join('')}`,
    ],
  },
  notebook: {
    name: 'pen doodles', move: 'wobble', scale: 0.9,
    defs: () => '<filter id="pen" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.200"/></filter>',
    items: [
      line('M-16-17L16-33 5-4-2-14ZM16-33L-2-14-3-3 2-9', 'M-15-5Q-11-8-9-5'),
      line('M-5-12C-5-17-11-19-11-26A11 11 0 0 1 11-26C11-19 5-17 5-12ZM-4-8H4M-3-4H3', 'M-4-24L-1-20 1-25 4-20'),
      line('M-13-20H8V-9Q8-2 1-2H-6Q-13-2-13-9ZM8-17Q16-18 15-12T7-8', 'M-7-25Q-10-28-7-31T-7-37M1-25Q-2-28 1-31T1-37'),
      line('M13-17A13 13 0 1 1-13-17A13 13 0 1 1 13-17ZM-5-21V-19M5-21V-19', 'M-7-13Q0-5 7-13'),
      line('M-13-22L0-28 13-22 0-16ZM-13-22V-8L0-1 13-8V-22M0-16V-1', 'M-9-13L-4-10M-9-8L-4-5'),
      line('M-7-6V-31L11-35V-10M-7-25L11-29M-7-6A4.500 3.700 0 1 1-16-6A4.500 3.700 0 1 1-7-6ZM11-10A4.500 3.700 0 1 1 2-10A4.500 3.700 0 1 1 11-10Z', 'M15-22Q18-25 15-28'),
    ],
  },
  stamp: {
    name: 'stamps', move: 'pop',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: STAMPS.map((art)       => (c, fill, roll) =>
      tilt(roll, 5, `<g filter="url(#sh)"><path d="M-13-35H13V-1H-13Z" fill="${c.panel}" stroke="${c.panel}" stroke-width="3.400" stroke-dasharray="0 4" stroke-linecap="round"/></g><rect x="-11" y="-33" width="22" height="30" fill="${fill}" fill-opacity=".16" stroke="${fill}" stroke-width="1"/>${put(0, -2, art(c, fill))}<path d="M-8-29.500H-2" stroke="${c.ink}" stroke-opacity=".6" stroke-width="1.500"/>`)),
  },
  tape: {
    name: 'snapshots', move: 'swing',
    defs: () => `<filter id="sh" x="-30%" y="-30%" width="160%" height="160%">${shade}</filter>`,
    items: SCENES.map((art)       => (c, fill, roll) => {
      const strip = fill === c.pops[1] ? c.accent : c.pops[1]
      return tilt(roll, 7, `<g filter="url(#sh)"><rect x="-13" y="-34" width="26" height="33" rx="1" fill="${c.panel}"/></g><rect x="-13" y="-34" width="26" height="33" rx="1" fill="none" stroke="${c.ink}" stroke-opacity=".25" stroke-width=".8"/><rect x="-10" y="-31" width="20" height="22" fill="${fill}" fill-opacity=".2"/>${art(c, fill)}<rect x="-8" y="-38" width="16" height="7" fill="${strip}" fill-opacity=".85" transform="rotate(-6 0 -34)"/>`)
    }),
  },
}

/** What a box collects, in words: "plants" for the leafy edge. */
const rowName = (pattern        ) => ROWS[pattern]?.name ?? 'plants'

/** One drawing by itself, with whatever it needs to be drawn. */
const rowItem = (pattern        , index        , c      ) => {
  const set = ROWS[pattern]       
  return `<defs>${set.defs?.(c) ?? ''}</defs>${(set.items[index]        )(c, c.accent, dice(3))}`
}

const rowWidth = (count        ) => Math.min(count, LONGEST) * CELL

/** One drawing for each finished reply; the newest pops up at the end. */
const row = (pattern        , color         , count        , isStill = false) => {
  const set = ROWS[pattern]
  if (!set) return garden(count, isStill)
  const first = Math.max(1, count - LONGEST + 1)
  const inks = [INKS.accent, ...INKS.pops]
  let out = ''
  for (let i = first; i <= count; i++) {
    const item = set.items[(i * 7 + 2) % set.items.length]        
    const body = `<g transform="scale(${set.scale ?? 1})">${item(INKS, inks[(i + Math.floor(i / 4)) % 4]          , dice(i * 31 + 5))}</g>`
    const live = isStill ? body : alive(body, i - first)
    out += put((i - first) * CELL + CELL / 2, 49, i === count ? `<g class="g" style="animation-delay:.25s">${live}</g>` : live)
  }
  const wide = rowWidth(count)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} 52" width="${wide}" height="52"><style>:root{${names(color.light, 0)}}@media (prefers-color-scheme:dark){:root{${names(color.dark, 0.2)}}}</style>${GROW}${isStill ? '' : moving(set.move)}<defs>${set.defs?.(INKS) ?? ''}</defs>${out}</svg>`
}

return {rowName,rowItem,rowWidth,row}})()
const {rim}=(()=>{
// What moves on the edge of the newest reply's box: a layer over the still edge, in the gutters, never behind words.
// It holds the edge's own decorations (`trim` in patterns.ts) and small bits that travel. No filter here covers the whole
// box, because the layer is drawn again on every frame.

                                          

                                         


const LEAF = 'M0 0Q5-6 14 0Q5 6 0 0Z'
const DROP = 'M0-8C3-3 5-1 5 2A5 5 0 0 1-5 2C-5-1-3-3 0-8Z'

const colors = (c      ) => [c.accent, ...c.pops]

/** Bits that fall down both sides, turning as they go. */
const fall = (art                         , spin        ) => (c      ) => ({
  style: `.f{animation:f 9s linear infinite both}@keyframes f{0%{transform:translate(var(--x),16px);opacity:0}8%,82%{opacity:1}to{transform:translate(calc(var(--x) + var(--d)),calc(100vh - 14px)) rotate(${spin}deg);opacity:0}}`,
  body: Array.from({ length: 8 }, (_, i) => {
    const near = 13 + ((i * 7) % 12)
    return `<g class="f" style="--x:${i % 2 ? `calc(100vw - ${near}px)` : `${near}px`};--d:${i % 3 ? 7 : -5}px;animation-delay:${-(i * 1.13).toFixed(2)}s">${art(colors(c)[i % 4]          )}</g>`
  }).join(''),
})

/** One of the box's own drawings goes for a walk along the bottom edge. */
const walk = (pattern        , index        , step        , seconds        , isStepped = false) => (c      ) => ({
  style: `.w{animation:w ${seconds}s linear infinite both}@keyframes w{0%{transform:translate(30px,calc(100vh - 12px));opacity:0}5%,95%{opacity:1}to{transform:translate(calc(100vw - 30px),calc(100vh - 12px));opacity:0}}.p{animation:p .9s ${isStepped ? 'steps(2,jump-none)' : 'cubic-bezier(.45,0,.55,1)'} infinite alternate}@keyframes p{${step}}`,
  body: `<g class="w"><g transform="scale(.72)"><g class="p">${rowItem(pattern, index, c)}</g></g></g>`,
})

/** Small lights that open and close around the edge. */
const PLACES = [['12%', '10px'], ['46%', '12px'], ['88%', '9px'], ['calc(100% - 11px)', '38%'], ['calc(100% - 12px)', '78%'], ['70%', 'calc(100% - 11px)'], ['28%', 'calc(100% - 10px)'], ['11px', '64%'], ['12px', '26%']]         
const glint = (art        , size        ) => (c      ) => ({
  style: '.t{animation:t 2.8s cubic-bezier(.45,0,.55,1) infinite both}@keyframes t{0%,to{transform:scale(0) rotate(-30deg)}50%{transform:none}}',
  body: PLACES.map(([x, y], i) => `<svg x="${x}" y="${y}" overflow="visible"><g transform="scale(${size * (i % 3 === 0 ? 1.3 : 1)})"><path class="t" style="animation-delay:${-((i * 1.7) % 2.8).toFixed(2)}s" d="${art}" fill="${colors(c)[i % 4]}"/></g></svg>`).join(''),
})

/** A light that runs around the frame, brightest at its head. */
const run = (inset        , round        ) => (c      ) => ({
  style: '.r{animation:r 7s linear infinite}@keyframes r{to{stroke-dashoffset:100}}',
  body: [[16, 0.25, 7], [9, 0.55, 4], [3, 1, 3]].map(([long, see, wide]) =>
    `<rect class="r" x="${inset}" y="${inset}" rx="${round}" style="width:calc(100% - ${inset * 2}px);height:calc(100% - ${inset * 2}px)" fill="none" stroke="${see === 1 ? c.pops[0] : c.accent}" stroke-opacity="${see}" stroke-width="${wide}" stroke-linecap="round" pathLength="100" stroke-dasharray="${long} ${100 - (long          )}" stroke-dashoffset="0"/>`).join(''),
})

const paint = (d        ) => (ink        ) => `<path d="${d}" fill="${ink}"/>`
const BURST = 'M0-11L2-4 8-8 5-2 11 0 5 2 8 8 2 4 0 11-2 4-8 8-5 2-11 0-5-2-8-8-2-4Z'

const MOVES                         = {
  rock: 'from{transform:rotate(-4deg)}to{transform:rotate(4deg)}',
  wag: 'from{transform:rotate(-11deg)}to{transform:rotate(11deg)}',
  sway: 'from{transform:rotate(-8deg)}to{transform:rotate(7deg)}',
  twist: 'from{transform:rotate(-50deg)}to{transform:rotate(50deg)}',
  bloom: 'from{transform:rotate(-30deg) scale(.88)}to{transform:rotate(42deg) scale(1.16)}',
  swell: 'from{transform:scale(.8)}to{transform:scale(1.25)}',
  pip: 'from{transform:scale(.45)}to{transform:scale(1.1)}',
  bob: 'from{transform:translateY(1.5px)}to{transform:translateY(-1px)}',
  nudge: 'from{transform:translateX(-3px)}to{transform:translateX(4px)}',
  curl: 'from{transform:none}to{transform:scale(1.22)}',
  ooze: 'from{transform:scaleY(.86)}to{transform:scaleY(1.16)}',
  rush: '0%,45%{opacity:1}55%,to{opacity:.35}',
  beat: '0%,49%{transform:none}50%,to{transform:translateY(3px)}',
  load: '0%,to{fill-opacity:1}50%{fill-opacity:.2}',
  press: '0%,70%{transform:none;opacity:1}84%{transform:scale(1.35);opacity:0}86%{transform:scale(1.35);opacity:.2}94%{transform:scale(.95);opacity:1}to{transform:none;opacity:1}',
  thread: 'to{stroke-dashoffset:calc(-1*var(--p))}',
}
// These run round and round; the rest go there and back.
const LOOPS                         = { load: '1.8s linear', press: '4s ease-out', thread: '1.6s linear' }

const RIMS                                                               = {
  drip: fall(paint(DROP), 0),
  leafy: fall(paint(LEAF), 300),
  tape: fall(paint('M-5-3H5V3H-5Z'), 420),
  wash: fall(paint(DROP), 0),
  crayon: walk('crayon', 3, 'from{transform:rotate(-7deg)}to{transform:rotate(7deg)}', 18),
  cut: walk('cut', 1, 'from{transform:rotate(-8deg)}to{transform:translateY(-4px) rotate(6deg)}', 16),
  stitch: walk('stitch', 1, 'from{transform:rotate(-14deg)}to{transform:rotate(14deg)}', 18),
  pixel: walk('pixel', 0, 'to{transform:translateY(-5px)}', 18, true),
  notebook: walk('notebook', 0, 'from{transform:translateY(2px) rotate(4deg)}to{transform:translateY(-7px) rotate(-6deg)}', 13),
  manga: glint(BURST, 0.95),
  talk: glint('M0-8L6 0 0 8-6 0Z', 0.9),
  card: glint(star4(10, 0.22), 1),
  sparkle: glint(star4(11, 0.12), 1.1),
  plain: run(9, 8),
  neon: run(12, 6),
  stamp: run(13, 3),
}

const rim = (pattern        , color         ) => {
  const make = RIMS[pattern]
  if (!make) return ''
  const { style, body } = make(INKS)
  const edge = PATTERNS.find(one => one.id === pattern)?.draw(INKS)
  const used = Object.keys(MOVES).filter(move => edge?.trim.includes(`live ${move}"`))
  const moves = used.map(move => `.${move}{animation:${move} ${LOOPS[move] ? `${LOOPS[move]} infinite` : '2s cubic-bezier(.45,0,.55,1) infinite alternate'} both}@keyframes ${move}{${MOVES[move]}}`).join('')
  // With reduced motion the decorations stand still, and the travelling bits go: they would hang in mid-air.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><style>:root{${names(color.light, 0)}}@media (prefers-color-scheme:dark){:root{${names(color.dark, 0.2)}}}${edge?.style ?? ''}${moves}${style}@media (prefers-reduced-motion:reduce){.a{display:none}.live{animation:none!important}}</style>${edge?.trim ?? ''}<g class="a">${body}</g></svg>`
}

return {rim}})()
const {sent}=(()=>{
// The frame of the messages you send: a quiet cousin of the reply box, in the same colour.
// The app keeps the words and only takes a frame here, one small drawing it cuts in nine: the corners stay as drawn,
// the sides stretch. So every ornament sits inside a corner.

                                                   

                                          


                                                                                         
                                 

// The box's own fill, given to the app in looks.ts: it differs by day and by night.
const CARD = 'bg-user-message', INK = 'text-primary', ACCENT = 'fill-accent', SOFT = 'bg-accent'
const V = 64
const frame = (i        , r        ) =>
  `M${i + r} ${i}H${V - i - r}A${r} ${r} 0 0 1 ${V - i} ${i + r}V${V - i - r}A${r} ${r} 0 0 1 ${V - i - r} ${V - i}H${i + r}A${r} ${r} 0 0 1 ${i} ${V - i - r}V${i + r}A${r} ${r} 0 0 1 ${i + r} ${i}Z`
const dot = (x        , y        , r        ) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const star = (x        , y        , r        ) => star4(r).replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${Math.round((+a + x) * 10) / 10} ${Math.round((+b + y) * 10) / 10}`)
const fill = (d        , color        ) => ({ d, color })        
const line = (d        , color        , strokeWidth        ) => ({ d, color, strokeWidth })        

                                                                                                                                                                                                                     

const FRAMES                                                                    = {
  drip: pops => ({
    slice: [30, 24, 14, 24],
    paths: [
      fill(frame(3, 10), CARD),
      line(frame(4, 9), ACCENT, 1.6),
      fill('M3 13A10 10 0 0 1 13 3H51A10 10 0 0 1 61 13V20A3 3 0 0 1 55 20V15Q55 12 52 12H50Q47 12 47 15V16A2.500 2.500 0 0 1 42 16V12H21Q18 12 18 15V24A3 3 0 0 1 12 24V15Q12 12 10.500 12Q9 12 9 15V17A3 3 0 0 1 3 17Z', ACCENT),
      line('M12 8L15 7M46 7L49 8.500', pops[0]          , 2),
      line('M19 8L21 6.500M54 7.500L56 9.500', pops[1]          , 2),
    ],
    room: [24, 24, 13],
  }),
  crayon: () => ({
    slice: 18,
    paths: [
      fill('M4 5L61 4L60 60L4 61Z', CARD),
      line('M4 6Q30 3 61 4Q59 30 61 60Q32 62 3 60Q5 30 4 6Z', INK, 2.2),
      line('M6 3Q32 6 59 3Q62 32 59 61Q30 58 5 62Q2 30 6 3Z', INK, 1.2),
    ],
  }),
  leafy: pops => ({
    slice: [20, 30, 14, 14],
    paths: [
      fill(frame(5, 7), CARD),
      line(frame(5, 7), ACCENT, 1.4),
      fill('M44 5Q38-1 36 2Q38 6 44 5ZM46 5Q42 12 38 11Q38 6 46 5ZM59 18Q65 20 64 25Q59 25 59 18Z', ACCENT),
      ...[[56, 4], [60, 7], [58.500, 12], [53.500, 12], [52, 7]].map(([x, y]) => fill(dot(x          , y          , 2.8), pops[0]          )),
      fill(dot(56, 8.500, 2.2), CARD),
    ],
  }),
  plain: () => ({ radius: 10, borderColor: ACCENT, borderWidth: 1 }),
  manga: () => ({
    slice: [10, 30, 18, 10],
    paths: [
      fill('M3 3H61V50H52L55 61L41 50H3Z', CARD),
      line('M3 3H61V50H52L55 61L41 50H3Z', INK, 2.6),
    ],
    room: [13, 18, 24],
  }),
  cut: pops => ({
    slice: 14,
    rotate: -0.5,
    shadow: { y: 1, blur: 3, color: '#0004' },
    paths: [fill('M2 6L62 2L61 58L5 62Z', pops[1]          ), fill('M4 3L60 5L62 61L2 59Z', ACCENT), fill('M6 7L58 6L59 57L5 58Z', CARD)],
  }),
  wash: (pops, accent) => ({
    slice: 26,
    paths: [
      fill(frame(5, 12), CARD),
      line(frame(5, 12), `${accent}66`, 5),
      fill(dot(54, 10, 9), `${pops[0]}77`),
      fill(dot(48, 8, 5), `${pops[1]}66`),
      fill(dot(10, 54, 8), `${pops[2]}77`),
    ],
  }),
  stitch: () => ({
    slice: 18,
    paths: [
      fill(frame(1, 8), ACCENT),
      fill(frame(4, 5), CARD),
      line('M8 8L14 14M14 8L8 14M50 8L56 14M56 8L50 14M8 50L14 56M14 50L8 56M50 50L56 56M56 50L50 56', ACCENT, 1.8),
    ],
    room: [16, 22, 16],
  }),
  talk: () => ({
    slice: [14, 26, 18, 14],
    paths: [fill(frame(2, 8), CARD), line(frame(3, 8), INK, 2.4), line(frame(7, 5), ACCENT, 1.2), fill('M44 53H54L49 60Z', ACCENT)],
  }),
  pixel: () => ({
    slice: 14,
    paths: [
      fill('M9 0H55V3H58V6H61V9H64V55H61V58H58V61H55V64H9V61H6V58H3V55H0V9H3V6H6V3H9Z', INK),
      fill('M9 3H55V6H58V9H61V55H58V58H55V61H9V58H6V55H3V9H6V6H9Z', CARD),
      fill('M9 3H55V6H9ZM3 9H6V55H3Z', SOFT),
    ],
  }),
  neon: pops => ({
    slice: 20,
    shadow: { blur: 8, color: ACCENT },
    paths: [
      fill(frame(3, 6), CARD),
      line('M3 18V9A6 6 0 0 1 9 3H18M46 61H55A6 6 0 0 0 61 55V46', ACCENT, 2.4),
      line('M46 3H55A6 6 0 0 1 61 9V18M18 61H9A6 6 0 0 1 3 55V46', pops[2]          , 2.4),
    ],
  }),
  card: () => ({
    slice: 16,
    paths: [
      fill(frame(2, 6), CARD),
      line(frame(3, 6), ACCENT, 2),
      line(frame(8, 1), ACCENT, 1),
      fill('M8 3L13 8L8 13L3 8ZM56 3L61 8L56 13L51 8ZM8 51L13 56L8 61L3 56ZM56 51L61 56L56 61L51 56Z', ACCENT),
    ],
  }),
  sparkle: pops => ({
    slice: [24, 30, 14, 14],
    paths: [
      fill(frame(6, 9), CARD),
      line(frame(6, 9), ACCENT, 1.4),
      fill(star(55, 9, 9), ACCENT),
      fill(star(41, 6, 4), pops[0]          ),
      fill(star(59, 21, 3), pops[1]          ),
    ],
  }),
  notebook: pops => ({
    slice: [10, 20, 20, 20],
    shadow: { y: 1, blur: 3, color: '#0003' },
    paths: [fill('M2 2H62V48L48 62H2Z', CARD), fill('M48 62V48H62Z', SOFT), line('M12 2V62', pops[2]          , 1.4), line('M2 2H62V48L48 62H2Z', 'border-strong', 1)],
    room: [13, 24, 13],
  }),
  stamp: () => ({
    slice: 18,
    shadow: { y: 1, blur: 2, color: '#0004' },
    paths: [
      fill('M9 2H55A7 7 0 0 0 62 9V55A7 7 0 0 0 55 62H9A7 7 0 0 0 2 55V9A7 7 0 0 0 9 2Z', CARD),
      line('M13 6H51A8 8 0 0 0 58 13V51A8 8 0 0 0 51 58H13A8 8 0 0 0 6 51V13A8 8 0 0 0 13 6Z', ACCENT, 1.4),
    ],
    room: [16, 20, 16],
  }),
  tape: pops => ({
    slice: [20, 38, 12, 12],
    rotate: 0.5,
    shadow: { y: 1, blur: 4, color: '#0004' },
    paths: [fill('M2 7H62V62H2Z', CARD), fill('M32 3L56 1L57 11L33 13Z', `${pops[1]}cc`)],
  }),
}

/** How a sent message looks beside one box, in one colour. */
const sent = (pattern        , color         )                   => {
  const { paths, slice, room = [14, 18, 14], ...rest } = (FRAMES[pattern] ?? (()       => ({})))(color.light.pops, color.light.accent)
  return {
    color: INK,
    backgroundColor: CARD,
    ...rest,
    ...(paths && { fill: { vector: { viewBox: V, slice, paths } } }),
    paddingTop: room[0],
    paddingX: room[1],
    paddingBottom: room[2],
  }                    
}

return {sent}})()
export { COLORS, PATTERNS, cardOf, draw, rim, row, rowName, rowWidth, sent }
