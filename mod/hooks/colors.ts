// Written by tools/make-palettes.mjs. Change the recipe there, not here.

export type Surface = 'surface-0' | 'surface-1' | 'surface-2' | 'text-primary' | 'text-secondary' | 'text-muted'
export type Shade = { anchors: Record<Surface, string> & { 'surface-3'?: string }; accent: string; pops: readonly string[]; card?: string }
export type Palette = { id: string; name: string; light: Shade; dark: Shade }

export const COLORS: readonly Palette[] = [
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
