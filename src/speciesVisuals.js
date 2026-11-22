/**
 * Visual and anatomical morphology definitions for each bird species.
 * Coordinates keep the vocal tract landmarks (beak, head, throat, trachea,
 * syrinx, air sacs) aligned while transforming plumage, silhouette, tail,
 * beak geometry, and species-specific markings.
 */

export const SPECIES_VISUALS = {
  nightingale: {
    label: 'Ruiseñor común · Luscinia megarhynchos',
    habitat: 'forest',
    tracheaPath: 'M 248 158 Q 262 184 274 208',
    bodyGrad: ['#7c5d46', '#5c4332', '#3a2a1f'],
    bellyGrad: ['#e3d4c1', '#b7a28c'],
    wingGrad: ['#855c40', '#4a3121'],
    tailColors: ['#5b3d2b', '#6d4a34'],
    legsColor: '#9c836e',
    beak: {
      upperPath: 'M 217 104 L 152 114 L 214 118 Z',
      lowerPath: 'M 214 118 L 158 120 L 217 127 Z',
      upperFill: '#5c493b',
      lowerFill: '#45352b',
      stroke: '#2b2019'
    },
    bodyPath:
      'M 215 130 C 200 100, 225 65, 265 65 C 300 65, 325 90, 330 120 C 365 155, 425 200, 445 265 C 430 305, 385 330, 325 330 C 260 330, 215 285, 210 225 C 208 185, 212 155, 215 130 Z',
    bellyPath:
      'M 216 160 C 205 205, 212 275, 268 312 C 308 332, 355 322, 378 300 C 330 290, 275 245, 255 180 Z',
    wingPath:
      'M 285 168 C 345 162, 415 202, 448 272 C 410 278, 345 260, 295 222 C 275 205, 272 180, 285 168 Z',
    tail1Path: 'M 410 280 L 568 332 L 555 352 L 395 305 Z',
    tail2Path: 'M 418 272 L 584 312 L 574 332 L 405 292 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: false
    }
  },

  blackbird: {
    label: 'Mirlo común · Turdus merula',
    habitat: 'forest',
    tracheaPath: 'M 248 158 Q 266 184 275 208',
    bodyGrad: ['#2b3036', '#181b1f', '#0d0f12'],
    bellyGrad: ['#262a30', '#13161a'],
    wingGrad: ['#23272c', '#101215'],
    tailColors: ['#14171a', '#1d2126'],
    legsColor: '#4b453f',
    beak: {
      upperPath: 'M 218 101 L 142 113 L 214 118 Z',
      lowerPath: 'M 214 118 L 148 120 L 218 128 Z',
      upperFill: '#f59e0b',
      lowerFill: '#d97706',
      stroke: '#92400e'
    },
    bodyPath:
      'M 214 128 C 198 98, 224 62, 266 62 C 304 62, 330 88, 336 120 C 374 156, 434 202, 452 268 C 436 308, 390 334, 326 334 C 258 334, 214 288, 209 226 C 207 185, 211 154, 214 128 Z',
    bellyPath:
      'M 216 162 C 206 208, 214 278, 270 315 C 310 335, 358 325, 382 302 C 334 292, 278 246, 256 180 Z',
    wingPath:
      'M 288 166 C 350 158, 422 200, 456 274 C 416 280, 348 262, 296 222 C 276 204, 274 178, 288 166 Z',
    tail1Path: 'M 412 280 L 586 338 L 572 358 L 396 305 Z',
    tail2Path: 'M 420 272 L 598 316 L 588 336 L 406 292 Z',
    features: {
      eyeRing: true,
      eyeBrow: false,
      headCap: false
    }
  },

  canary: {
    label: 'Canario doméstico · Serinus canaria',
    habitat: 'forest',
    tracheaPath: 'M 249 158 L 273 206',
    bodyGrad: ['#fde047', '#eab308', '#ca8a04'],
    bellyGrad: ['#fef9c3', '#fde047'],
    wingGrad: ['#facc15', '#a16207'],
    tailColors: ['#ca8a04', '#eab308'],
    legsColor: '#e2b59a',
    beak: {
      upperPath: 'M 218 103 L 172 115 L 214 119 Z',
      lowerPath: 'M 214 119 L 176 121 L 218 128 Z',
      upperFill: '#f4c7a1',
      lowerFill: '#dfa980',
      stroke: '#9a6b48'
    },
    bodyPath:
      'M 215 130 C 202 100, 226 67, 263 67 C 296 67, 320 92, 324 122 C 356 154, 412 198, 430 260 C 416 298, 376 324, 322 324 C 262 324, 218 282, 212 224 C 210 186, 213 156, 215 130 Z',
    bellyPath:
      'M 218 160 C 208 202, 215 270, 268 306 C 306 325, 348 316, 370 296 C 325 286, 275 242, 255 180 Z',
    wingPath:
      'M 284 170 C 340 165, 404 202, 434 266 C 398 272, 338 256, 292 220 C 274 204, 272 182, 284 170 Z',
    tail1Path: 'M 402 276 L 548 326 L 536 344 L 388 300 Z',
    tail2Path: 'M 410 268 L 560 308 L 550 326 L 398 288 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: false
    }
  },

  thrush: {
    label: 'Zorzal patagónico · Turdus falcklandii',
    habitat: 'forest',
    tracheaPath: 'M 248 158 Q 264 184 274 208',
    bodyGrad: ['#766f66', '#57524b', '#3a3631'],
    bellyGrad: ['#dfd0b8', '#b89f7d'],
    wingGrad: ['#5b554e', '#34302b'],
    tailColors: ['#3b3733', '#4b4640'],
    legsColor: '#d4a74a',
    beak: {
      upperPath: 'M 218 102 L 146 113 L 214 118 Z',
      lowerPath: 'M 214 118 L 152 120 L 218 128 Z',
      upperFill: '#facc15',
      lowerFill: '#eab308',
      stroke: '#854d0e'
    },
    bodyPath:
      'M 214 128 C 199 98, 224 63, 265 63 C 303 63, 329 89, 335 120 C 372 156, 432 202, 450 268 C 434 308, 388 333, 325 333 C 258 333, 214 287, 209 225 C 207 185, 211 154, 214 128 Z',
    bellyPath:
      'M 216 160 C 206 206, 213 276, 269 313 C 309 333, 357 323, 380 300 C 332 290, 276 245, 255 180 Z',
    wingPath:
      'M 286 167 C 348 160, 418 201, 452 273 C 412 279, 346 261, 295 222 C 275 204, 273 179, 286 167 Z',
    tail1Path: 'M 412 280 L 576 336 L 562 356 L 396 305 Z',
    tail2Path: 'M 420 272 L 590 315 L 580 335 L 406 292 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: true,
      headCapFill: '#1f2328',
      neckCollar: false
    }
  },

  wren: {
    label: 'Chochín / Ratona · Troglodytes',
    habitat: 'forest',
    tracheaPath: 'M 250 159 L 272 204',
    bodyGrad: ['#8d593c', '#694029', '#452818'],
    bellyGrad: ['#e8cfb4', '#c49f7c'],
    wingGrad: ['#78472d', '#492919'],
    tailColors: ['#5c3621', '#73442a'],
    legsColor: '#a88972',
    beak: {
      upperPath: 'M 217 105 L 150 113 L 214 117 Z',
      lowerPath: 'M 214 117 L 156 119 L 217 125 Z',
      upperFill: '#6b5344',
      lowerFill: '#503d31',
      stroke: '#2e221b'
    },
    bodyPath:
      'M 216 130 C 202 102, 226 68, 264 68 C 296 68, 320 92, 325 124 C 358 158, 408 202, 424 256 C 412 294, 374 322, 322 322 C 260 322, 216 282, 211 224 C 209 186, 213 156, 216 130 Z',
    bellyPath:
      'M 217 162 C 208 204, 215 270, 268 306 C 306 324, 348 314, 368 294 C 324 284, 274 242, 255 180 Z',
    wingPath:
      'M 282 172 C 336 168, 396 202, 422 260 C 388 266, 332 252, 290 218 C 272 204, 270 184, 282 172 Z',
    // Characteristic cocked-up short tail of a wren
    tail1Path: 'M 408 258 L 512 180 L 526 196 L 420 278 Z',
    tail2Path: 'M 402 250 L 495 162 L 510 176 L 414 268 Z',
    features: {
      eyeRing: false,
      eyeBrow: true,
      headCap: false,
      neckCollar: false
    }
  },

  duck: {
    label: 'Ánade real (Pato) · Anas platyrhynchos',
    habitat: 'pond',
    scene: 'water',
    tracheaPath: 'M 246 156 C 234 176, 286 186, 274 209',
    bodyGrad: ['#949ca3', '#6f777e', '#495057'],
    bellyGrad: ['#854531', '#5c2d1e'],
    wingGrad: ['#6e655c', '#3d3732'],
    tailColors: ['#3b4147', '#555c63'],
    legsColor: '#f97316',
    beak: {
      // Wide, flat duck bill with rounded tip
      upperPath: 'M 218 103 C 192 103, 152 106, 140 112 C 136 115, 138 119, 146 119 L 214 119 Z',
      lowerPath: 'M 214 119 L 148 119 C 143 122, 148 126, 160 126 L 218 127 Z',
      upperFill: '#d9bd38',
      lowerFill: '#b89a22',
      stroke: '#6b5a14'
    },
    bodyPath:
      'M 216 128 C 202 98, 224 64, 264 64 C 298 64, 322 92, 326 128 C 362 158, 438 192, 466 254 C 454 304, 404 334, 326 334 C 254 334, 210 292, 206 232 C 204 190, 210 156, 216 128 Z',
    bellyPath:
      'M 214 156 C 202 204, 210 274, 268 312 C 306 334, 356 326, 384 302 C 334 292, 276 244, 254 176 Z',
    wingPath:
      'M 288 176 C 354 166, 428 198, 462 260 C 420 272, 348 258, 294 224 C 274 210, 274 188, 288 176 Z',
    tail1Path: 'M 436 266 L 548 272 L 540 292 L 424 292 Z',
    tail2Path: 'M 442 256 L 560 250 L 552 272 L 430 278 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: true,
      headCapFill: '#147a58',
      neckCollar: true
    }
  },

  goose: {
    label: 'Ganso común · Anser anser',
    habitat: 'pond',
    scene: 'water',
    tracheaPath: 'M 245 154 C 224 174, 294 188, 274 210',
    bodyGrad: ['#8f8a82', '#6b665f', '#4a4640'],
    bellyGrad: ['#dcd6cc', '#b3aba0'],
    wingGrad: ['#787268', '#4a453e'],
    tailColors: ['#57524b', '#6e685f'],
    legsColor: '#f97316',
    beak: {
      // Heavy, deeper orange goose bill
      upperPath: 'M 218 98 L 138 110 C 134 114, 136 119, 144 119 L 214 119 Z',
      lowerPath: 'M 214 119 L 146 119 C 142 123, 148 128, 162 128 L 218 128 Z',
      upperFill: '#f97316',
      lowerFill: '#ea580c',
      stroke: '#9a3412'
    },
    // Longer neck & larger, deeper torso
    bodyPath:
      'M 215 130 C 198 96, 222 58, 264 58 C 302 58, 326 88, 328 128 C 362 162, 446 196, 474 260 C 460 310, 408 338, 326 338 C 250 338, 206 294, 202 232 C 200 188, 208 156, 215 130 Z',
    bellyPath:
      'M 212 158 C 200 206, 208 278, 268 316 C 308 338, 362 330, 392 306 C 340 294, 278 246, 254 176 Z',
    wingPath:
      'M 288 176 C 358 166, 434 200, 470 264 C 426 276, 352 262, 294 226 C 274 212, 274 188, 288 176 Z',
    tail1Path: 'M 444 270 L 560 284 L 552 306 L 430 296 Z',
    tail2Path: 'M 450 260 L 572 264 L 564 286 L 436 282 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: false,
      neckCollar: false
    }
  },

  cristofue: {
    label: 'Cristofué · Pitangus sulphuratus',
    habitat: 'forest',
    tracheaPath: 'M 248 158 Q 262 184 274 208',
    bodyGrad: ['#7c6142', '#5b462e', '#3c2e1e'],
    bellyGrad: ['#fde047', '#eab308'],
    wingGrad: ['#8a5636', '#4a3220'],
    tailColors: ['#4a3623', '#614830'],
    legsColor: '#48423c',
    beak: {
      // Straight, sturdy flycatcher bill
      upperPath: 'M 218 100 L 144 114 L 214 118 Z',
      lowerPath: 'M 214 118 L 150 120 L 218 128 Z',
      upperFill: '#272b33',
      lowerFill: '#171a1f',
      stroke: '#0d0f12'
    },
    bodyPath:
      'M 214 128 C 199 98, 224 62, 265 62 C 302 62, 328 88, 334 120 C 370 156, 430 202, 448 266 C 432 306, 386 332, 324 332 C 258 332, 214 286, 209 224 C 207 185, 211 154, 214 128 Z',
    bellyPath:
      'M 216 156 C 204 204, 212 276, 268 314 C 308 334, 356 324, 380 302 C 332 292, 276 246, 255 178 Z',
    wingPath:
      'M 286 167 C 348 160, 418 201, 450 272 C 412 278, 346 260, 295 222 C 275 204, 273 179, 286 167 Z',
    tail1Path: 'M 412 280 L 572 334 L 558 354 L 396 305 Z',
    tail2Path: 'M 420 272 L 586 314 L 576 334 L 406 292 Z',
    features: {
      eyeRing: false,
      eyeBrow: true,
      eyeBrowStroke: '#f8fafc',
      eyeBrowWidth: '5.5',
      headCap: true,
      headCapFill: '#171a1f',
      eyeMask: true,
      throatBib: true,
      neckCollar: false
    }
  },

  paraulata: {
    label: 'Paraulata llanera · Mimus gilvus',
    habitat: 'forest',
    tracheaPath: 'M 248 158 Q 263 184 274 208',
    bodyGrad: ['#a3aab1', '#7d848b', '#5a6168'],
    bellyGrad: ['#f1f3f5', '#cfd4d9'],
    wingGrad: ['#5f666e', '#33383e'],
    tailColors: ['#2f3439', '#3d4349'],
    legsColor: '#2b2f34',
    beak: {
      // Slender, slightly decurved mimid bill
      upperPath: 'M 218 103 Q 180 104 146 116 L 214 118 Z',
      lowerPath: 'M 214 118 L 152 118 Q 184 124 218 126 Z',
      upperFill: '#1f2328',
      lowerFill: '#15181c',
      stroke: '#0b0d10'
    },
    bodyPath:
      'M 215 128 C 201 99, 225 64, 265 64 C 301 64, 326 89, 331 120 C 366 156, 426 200, 444 264 C 429 304, 384 330, 324 330 C 259 330, 215 285, 210 224 C 208 185, 212 154, 215 128 Z',
    bellyPath:
      'M 216 158 C 205 204, 212 274, 268 311 C 307 331, 354 321, 377 299 C 330 289, 275 244, 255 178 Z',
    wingPath:
      'M 286 168 C 346 162, 414 202, 446 270 C 409 277, 345 259, 295 222 C 275 205, 273 180, 286 168 Z',
    // Long mockingbird tail
    tail1Path: 'M 408 278 L 598 344 L 584 366 L 392 304 Z',
    tail2Path: 'M 416 270 L 612 322 L 602 344 L 402 290 Z',
    features: {
      eyeRing: false,
      eyeBrow: true,
      eyeBrowStroke: '#f8fafc',
      eyeBrowWidth: '3.6',
      headCap: false,
      eyeMask: true,
      eyeMaskPath: 'M 212 100 L 300 100 L 298 107 L 212 107 Z',
      irisColor: '#facc15',
      wingBars: true,
      tailTips: true,
      throatBib: false,
      neckCollar: false
    }
  },

  turpial: {
    label: 'Turpial venezolano · Icterus icterus',
    habitat: 'forest',
    tracheaPath: 'M 248 158 Q 264 184 274 208',
    bodyGrad: ['#fb923c', '#f97316', '#c2410c'],
    bellyGrad: ['#fdba74', '#f97316'],
    wingGrad: ['#1e2228', '#0d0f12'],
    tailColors: ['#14171c', '#1e2228'],
    legsColor: '#374151',
    beak: {
      // Long, sharp conical icterid bill
      upperPath: 'M 218 102 L 140 115 L 214 118 Z',
      lowerPath: 'M 214 118 L 145 119 L 218 127 Z',
      upperFill: '#2b303a',
      lowerFill: '#475569',
      stroke: '#0f172a'
    },
    bodyPath:
      'M 214 128 C 199 98, 224 62, 265 62 C 302 62, 328 88, 334 120 C 370 156, 430 202, 448 266 C 432 306, 386 332, 324 332 C 258 332, 214 286, 209 224 C 207 185, 211 154, 214 128 Z',
    bellyPath:
      'M 216 156 C 204 204, 212 276, 268 314 C 308 334, 356 324, 380 302 C 332 292, 276 246, 255 178 Z',
    wingPath:
      'M 286 167 C 348 160, 418 201, 450 272 C 412 278, 346 260, 295 222 C 275 204, 273 179, 286 167 Z',
    tail1Path: 'M 412 280 L 574 334 L 560 354 L 396 305 Z',
    tail2Path: 'M 420 272 L 588 314 L 578 334 L 406 292 Z',
    features: {
      eyeRing: true,
      eyeRingStroke: '#38bdf8',
      irisColor: '#facc15',
      eyeBrow: false,
      headCap: true,
      headCapFill: '#111318',
      eyeMask: false,
      throatBib: true,
      throatBibFill: '#111318',
      wingBars: true,
      wingBarsStroke: '#f8fafc',
      tailTips: false,
      neckCollar: false
    }
  },

  cardenalito: {
    label: 'Cardenalito · Spinus cucullatus',
    habitat: 'forest',
    tracheaPath: 'M 249 158 L 273 206',
    bodyGrad: ['#ef4444', '#dc2626', '#991b1b'],
    bellyGrad: ['#f87171', '#dc2626'],
    wingGrad: ['#1c2026', '#0d0f12'],
    tailColors: ['#111418', '#1d2128'],
    legsColor: '#4b5563',
    beak: {
      // Compact, sharp conical finch bill
      upperPath: 'M 218 103 L 170 115 L 214 119 Z',
      lowerPath: 'M 214 119 L 174 121 L 218 128 Z',
      upperFill: '#374151',
      lowerFill: '#1f2937',
      stroke: '#111827'
    },
    bodyPath:
      'M 215 130 C 202 100, 226 67, 263 67 C 296 67, 320 92, 324 122 C 356 154, 412 198, 430 260 C 416 298, 376 324, 322 324 C 262 324, 218 282, 212 224 C 210 186, 213 156, 215 130 Z',
    bellyPath:
      'M 218 160 C 208 202, 215 270, 268 306 C 306 325, 348 316, 370 296 C 325 286, 275 242, 255 180 Z',
    wingPath:
      'M 284 170 C 340 165, 404 202, 434 266 C 398 272, 338 256, 292 220 C 274 204, 272 182, 284 170 Z',
    tail1Path: 'M 402 276 L 548 326 L 536 344 L 388 300 Z',
    tail2Path: 'M 410 268 L 560 308 L 550 326 L 398 288 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: true,
      headCapFill: '#121418',
      eyeMask: false,
      throatBib: true,
      throatBibFill: '#121418',
      wingBars: true,
      wingBarsStroke: '#ef4444',
      tailTips: false,
      neckCollar: false
    }
  },

  guacamaya: {
    label: 'Guacamaya azul-amarilla · Ara ararauna',
    habitat: 'forest',
    tracheaPath: 'M 247 156 Q 266 184 275 209',
    bodyGrad: ['#0284c7', '#0369a1', '#075985'],
    bellyGrad: ['#fde047', '#f59e0b'],
    wingGrad: ['#0ea5e9', '#0369a1'],
    tailColors: ['#0369a1', '#0284c7'],
    legsColor: '#4b5563',
    beak: {
      // Large, deeply curved hooked macaw bill
      upperPath: 'M 218 96 C 180 90, 146 104, 142 132 C 154 126, 170 120, 214 119 Z',
      lowerPath: 'M 214 119 C 194 128, 174 130, 168 123 L 218 128 Z',
      upperFill: '#1f242b',
      lowerFill: '#111418',
      stroke: '#090b0d'
    },
    bodyPath:
      'M 214 128 C 199 96, 224 60, 266 60 C 304 60, 330 88, 336 122 C 374 158, 434 204, 452 268 C 436 310, 390 335, 326 335 C 258 335, 214 288, 209 225 C 207 185, 211 154, 214 128 Z',
    bellyPath:
      'M 216 156 C 204 204, 212 278, 268 315 C 308 335, 358 326, 382 302 C 334 292, 276 246, 255 178 Z',
    wingPath:
      'M 288 167 C 350 160, 420 202, 452 274 C 414 280, 348 262, 296 222 C 276 204, 274 179, 288 167 Z',
    // Long macaw tail
    tail1Path: 'M 412 280 L 606 352 L 592 374 L 396 306 Z',
    tail2Path: 'M 420 272 L 618 330 L 608 352 L 406 292 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: true,
      headCapFill: '#10b981',
      eyeMask: true,
      eyeMaskFill: '#f8fafc',
      eyeMaskPath: 'M 214 96 C 236 92, 266 96, 272 114 C 254 122, 230 122, 214 116 Z',
      irisColor: '#facc15',
      throatBib: true,
      throatBibFill: '#111318',
      earTufts: false,
      wingBars: false,
      tailTips: false,
      neckCollar: false
    }
  },

  buho: {
    label: 'Búho cornudo · Bubo virginianus',
    habitat: 'forest',
    scene: 'cave',
    tracheaPath: 'M 246 155 C 232 175, 286 186, 274 209',
    bodyGrad: ['#786350', '#544335', '#33281f'],
    bellyGrad: ['#dfd0be', '#a68e76'],
    wingGrad: ['#5c4a3a', '#30251c'],
    tailColors: ['#3b2f25', '#4c3d30'],
    legsColor: '#8c7762',
    beak: {
      // Short, hooked nocturnal raptor bill
      upperPath: 'M 218 104 C 198 104, 184 112, 182 124 C 190 120, 200 118, 214 119 Z',
      lowerPath: 'M 214 119 L 188 120 L 217 126 Z',
      upperFill: '#292524',
      lowerFill: '#1c1917',
      stroke: '#0c0a09'
    },
    bodyPath:
      'M 215 126 C 202 96, 224 62, 264 62 C 304 62, 328 90, 334 124 C 370 158, 424 202, 438 264 C 424 304, 382 332, 322 332 C 256 332, 212 288, 208 226 C 206 186, 210 154, 215 126 Z',
    bellyPath:
      'M 216 158 C 206 206, 214 276, 268 312 C 308 332, 354 322, 376 300 C 330 290, 276 244, 255 178 Z',
    wingPath:
      'M 284 170 C 344 164, 410 202, 438 268 C 402 274, 342 258, 294 222 C 274 204, 272 182, 284 170 Z',
    tail1Path: 'M 404 278 L 526 320 L 516 338 L 390 302 Z',
    tail2Path: 'M 412 270 L 538 302 L 530 322 L 400 290 Z',
    features: {
      eyeRing: true,
      eyeRingStroke: '#2b221a',
      irisColor: '#facc15',
      earTufts: true,
      eyeBrow: false,
      headCap: false,
      eyeMask: false,
      throatBib: false,
      wingBars: false,
      tailTips: false,
      neckCollar: false
    }
  },

  colibri: {
    label: 'Colibrí esmeralda · Saucerottia tobaci',
    habitat: 'forest',
    scene: 'flower',
    tracheaPath: 'M 250 159 L 271 203',
    bodyGrad: ['#10b981', '#059669', '#064e3b'],
    bellyGrad: ['#34d399', '#047857'],
    wingGrad: ['#1e3a5f', '#0f172a'],
    tailColors: ['#0f2942', '#173854'],
    legsColor: '#334155',
    beak: {
      // Very long, needle-fine nectar-feeding bill
      upperPath: 'M 218 108 L 106 115 L 215 117 Z',
      lowerPath: 'M 215 117 L 110 117 L 218 122 Z',
      upperFill: '#1e293b',
      lowerFill: '#475569',
      stroke: '#0f172a'
    },
    bodyPath:
      'M 216 130 C 204 102, 226 68, 263 68 C 295 68, 318 92, 322 122 C 354 154, 404 196, 420 256 C 406 292, 368 318, 318 318 C 260 318, 218 278, 213 222 C 211 186, 214 156, 216 130 Z',
    bellyPath:
      'M 218 160 C 209 200, 216 266, 268 302 C 304 320, 344 310, 364 290 C 322 280, 274 240, 255 180 Z',
    wingPath:
      'M 282 170 C 336 164, 396 198, 426 262 C 392 268, 334 252, 290 218 C 272 204, 270 182, 282 170 Z',
    tail1Path: 'M 396 272 L 538 316 L 528 334 L 384 296 Z',
    tail2Path: 'M 404 264 L 550 296 L 542 314 L 392 284 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: false,
      eyeMask: false,
      throatBib: false,
      earTufts: false,
      wingBars: false,
      tailTips: false,
      neckCollar: false
    }
  },

  azulejo: {
    label: 'Azulejo de jardín · Thraupis episcopus',
    habitat: 'forest',
    tracheaPath: 'M 249 158 L 273 206',
    bodyGrad: ['#bfdbfe', '#60a5fa', '#3b82f6'],
    bellyGrad: ['#eff6ff', '#93c5fd'],
    wingGrad: ['#2563eb', '#1e40af'],
    tailColors: ['#1d4ed8', '#2563eb'],
    legsColor: '#64748b',
    beak: {
      upperPath: 'M 218 103 L 166 115 L 214 119 Z',
      lowerPath: 'M 214 119 L 171 121 L 218 128 Z',
      upperFill: '#334155',
      lowerFill: '#1e293b',
      stroke: '#0f172a'
    },
    bodyPath:
      'M 215 130 C 201 100, 226 66, 264 66 C 298 66, 322 90, 326 122 C 360 156, 416 198, 434 260 C 420 298, 378 326, 322 326 C 262 326, 218 282, 212 224 C 210 186, 213 156, 215 130 Z',
    bellyPath:
      'M 218 160 C 208 202, 215 272, 268 308 C 306 326, 350 318, 372 298 C 328 286, 276 242, 256 180 Z',
    wingPath:
      'M 284 168 C 342 162, 408 200, 438 266 C 402 272, 340 256, 294 220 C 276 204, 272 180, 284 168 Z',
    tail1Path: 'M 404 276 L 552 326 L 540 346 L 390 300 Z',
    tail2Path: 'M 412 268 L 566 308 L 556 328 L 400 288 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: false,
      eyeMask: false,
      throatBib: false,
      earTufts: false,
      wingBars: false,
      tailTips: false,
      neckCollar: false
    }
  },

  campanero: {
    label: 'Pájaro campanero · Procnias averano',
    habitat: 'forest',
    tracheaPath: 'M 248 156 Q 266 184 276 208',
    bodyGrad: ['#f8fafc', '#e2e8f0', '#cbd5e1'],
    bellyGrad: ['#ffffff', '#e2e8f0'],
    wingGrad: ['#1f2937', '#090d16'],
    tailColors: ['#cbd5e1', '#e2e8f0'],
    legsColor: '#3f3f46',
    beak: {
      upperPath: 'M 219 101 L 152 115 L 214 119 Z',
      lowerPath: 'M 214 119 L 156 121 L 219 130 Z',
      upperFill: '#18181b',
      lowerFill: '#09090b',
      stroke: '#000000'
    },
    bodyPath:
      'M 213 128 C 196 96, 224 58, 266 58 C 306 58, 334 86, 340 120 C 378 156, 438 202, 456 268 C 438 308, 392 334, 326 334 C 258 334, 212 288, 208 224 C 206 184, 210 154, 213 128 Z',
    bellyPath:
      'M 216 162 C 204 208, 212 278, 270 315 C 310 335, 358 325, 384 302 C 334 292, 278 246, 256 180 Z',
    wingPath:
      'M 288 166 C 352 158, 424 200, 458 274 C 418 280, 350 262, 298 222 C 276 204, 274 178, 288 166 Z',
    tail1Path: 'M 412 280 L 560 326 L 548 346 L 398 302 Z',
    tail2Path: 'M 420 272 L 574 308 L 564 328 L 408 292 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: true,
      headCapFill: '#6b3e26',
      eyeMask: false,
      throatBib: false,
      earTufts: false,
      wingBars: false,
      tailTips: false,
      neckCollar: false,
      wattleBeard: true
    }
  },

  guacharo: {
    label: 'Guácharo · Steatornis caripensis',
    habitat: 'forest',
    scene: 'cave',
    tracheaPath: 'M 248 158 Q 264 184 275 208',
    bodyGrad: ['#8b4513', '#6e351c', '#4a2110'],
    bellyGrad: ['#9a5233', '#6b361f'],
    wingGrad: ['#7c3f23', '#3e1b0d'],
    tailColors: ['#5c2d19', '#733a22'],
    legsColor: '#9c7061',
    beak: {
      upperPath: 'M 220 100 C 194 98, 166 105, 152 122 C 166 120, 184 119, 214 119 Z',
      lowerPath: 'M 214 119 L 164 121 L 218 128 Z',
      upperFill: '#4a3728',
      lowerFill: '#36261b',
      stroke: '#1e140d'
    },
    bodyPath:
      'M 212 130 C 196 98, 224 60, 266 60 C 306 60, 334 88, 340 122 C 378 156, 442 204, 460 270 C 442 310, 394 336, 326 336 C 258 336, 212 288, 208 226 C 206 186, 210 156, 212 130 Z',
    bellyPath:
      'M 216 162 C 206 208, 214 278, 270 315 C 310 335, 358 325, 384 302 C 334 292, 278 246, 256 180 Z',
    wingPath:
      'M 288 168 C 354 158, 428 202, 464 276 C 422 282, 350 264, 296 222 C 276 204, 274 178, 288 168 Z',
    tail1Path: 'M 416 280 L 606 346 L 592 368 L 400 306 Z',
    tail2Path: 'M 424 270 L 620 324 L 610 346 L 410 292 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: false,
      eyeMask: false,
      throatBib: false,
      earTufts: false,
      wingBars: true,
      tailTips: false,
      neckCollar: false,
      irisColor: '#1e3a8a'
    }
  },

  cuco: {
    label: 'Cuco europeo · Cuculus canorus',
    habitat: 'forest',
    tracheaPath: 'M 248 158 Q 264 184 275 208',
    bodyGrad: ['#94a3b8', '#64748b', '#475569'],
    bellyGrad: ['#f1f5f9', '#cbd5e1'],
    wingGrad: ['#64748b', '#334155'],
    tailColors: ['#475569', '#64748b'],
    legsColor: '#f59e0b',
    beak: {
      upperPath: 'M 218 102 C 194 103, 166 108, 152 117 L 214 118 Z',
      lowerPath: 'M 214 118 L 158 120 L 218 127 Z',
      upperFill: '#475569',
      lowerFill: '#ca8a04',
      stroke: '#1e293b'
    },
    bodyPath:
      'M 215 128 C 200 98, 226 64, 264 64 C 300 64, 326 88, 332 120 C 368 156, 428 202, 446 266 C 430 306, 384 332, 324 332 C 258 332, 214 286, 209 224 C 207 185, 211 154, 215 128 Z',
    bellyPath:
      'M 216 162 C 206 208, 214 278, 270 315 C 310 335, 358 325, 382 302 C 334 292, 278 246, 256 180 Z',
    wingPath:
      'M 288 166 C 350 158, 422 200, 456 274 C 416 280, 348 262, 296 222 C 276 204, 274 178, 288 166 Z',
    tail1Path: 'M 412 280 L 604 342 L 590 362 L 396 305 Z',
    tail2Path: 'M 420 272 L 616 320 L 606 340 L 406 292 Z',
    features: {
      eyeRing: true,
      eyeRingStroke: '#facc15',
      irisColor: '#facc15',
      eyeBrow: false,
      headCap: false,
      eyeMask: false,
      throatBib: false,
      earTufts: false,
      wingBars: false,
      tailTips: true,
      neckCollar: false
    }
  },

  cuervo: {
    label: 'Cuervo común · Corvus corax',
    habitat: 'forest',
    tracheaPath: 'M 246 154 C 228 176, 288 188, 274 210',
    bodyGrad: ['#27272a', '#18181b', '#09090b'],
    bellyGrad: ['#1f1f23', '#09090b'],
    wingGrad: ['#312e81', '#09090b'],
    tailColors: ['#09090b', '#18181b'],
    legsColor: '#18181b',
    beak: {
      upperPath: 'M 220 94 C 190 95, 148 103, 130 118 L 214 119 Z',
      lowerPath: 'M 214 119 L 136 121 L 220 132 Z',
      upperFill: '#18181b',
      lowerFill: '#09090b',
      stroke: '#000000'
    },
    bodyPath:
      'M 212 126 C 194 92, 222 54, 266 54 C 308 54, 336 84, 342 122 C 380 158, 448 202, 470 270 C 452 314, 404 340, 326 340 C 254 340, 206 294, 202 230 C 200 186, 206 154, 212 126 Z',
    bellyPath:
      'M 214 160 C 202 208, 210 280, 268 318 C 308 338, 362 330, 392 306 C 340 294, 278 246, 254 178 Z',
    wingPath:
      'M 288 164 C 356 154, 434 200, 470 276 C 424 284, 352 264, 296 224 C 274 206, 272 178, 288 164 Z',
    tail1Path: 'M 422 280 L 600 340 L 584 364 L 404 308 Z',
    tail2Path: 'M 430 270 L 614 316 L 602 340 L 414 294 Z',
    features: {
      eyeRing: false,
      eyeBrow: false,
      headCap: false,
      eyeMask: false,
      throatBib: false,
      earTufts: false,
      wingBars: false,
      tailTips: false,
      neckCollar: false
    }
  },

  gaviota: {
    label: 'Gaviota argéntea · Larus argentatus',
    habitat: 'pond',
    scene: 'water',
    tracheaPath: 'M 247 156 C 234 176, 284 186, 274 208',
    bodyGrad: ['#f8fafc', '#cbd5e1', '#94a3b8'],
    bellyGrad: ['#ffffff', '#f1f5f9'],
    wingGrad: ['#94a3b8', '#334155'],
    tailColors: ['#e2e8f0', '#f8fafc'],
    legsColor: '#fda4af',
    beak: {
      upperPath: 'M 219 99 C 190 100, 148 106, 134 119 C 148 119, 178 119, 214 119 Z',
      lowerPath: 'M 214 119 L 144 121 C 148 126, 160 128, 172 128 L 219 128 Z',
      upperFill: '#facc15',
      lowerFill: '#eab308',
      stroke: '#a16207'
    },
    bodyPath:
      'M 215 128 C 198 96, 224 60, 265 60 C 302 60, 328 88, 332 124 C 368 158, 440 198, 466 260 C 452 308, 404 336, 326 336 C 254 336, 210 292, 206 230 C 204 188, 210 156, 215 128 Z',
    bellyPath:
      'M 214 158 C 202 206, 210 276, 268 314 C 306 336, 358 326, 386 302 C 334 292, 276 244, 254 176 Z',
    wingPath:
      'M 288 172 C 356 164, 430 198, 464 262 C 422 274, 348 260, 294 224 C 274 210, 274 184, 288 172 Z',
    tail1Path: 'M 434 268 L 562 288 L 552 310 L 420 296 Z',
    tail2Path: 'M 442 258 L 574 268 L 564 290 L 428 282 Z',
    features: {
      eyeRing: true,
      eyeRingStroke: '#f59e0b',
      irisColor: '#fde047',
      eyeBrow: false,
      headCap: false,
      eyeMask: false,
      throatBib: false,
      earTufts: false,
      wingBars: false,
      tailTips: false,
      neckCollar: false
    }
  }
};
