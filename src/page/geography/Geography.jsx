import React from 'react'
import { ResponsiveChoropleth } from '@nivo/geo'
import { Box } from '@mui/material'
import {geo} from './world_countries'
const data=[
  {
    "id": "AFG",
    "value": 983302
  },
  {
    "id": "AGO",
    "value": 216098
  },
  {
    "id": "ALB",
    "value": 994685
  },
  {
    "id": "ARE",
    "value": 275848
  },
  {
    "id": "ARG",
    "value": 476945
  },
  {
    "id": "ARM",
    "value": 749001
  },
  {
    "id": "ATA",
    "value": 341313
  },
  {
    "id": "ATF",
    "value": 578405
  },
  {
    "id": "AUT",
    "value": 581050
  },
  {
    "id": "AZE",
    "value": 891716
  },
  {
    "id": "BDI",
    "value": 847493
  },
  {
    "id": "BEL",
    "value": 881696
  },
  {
    "id": "BEN",
    "value": 575031
  },
  {
    "id": "BFA",
    "value": 906999
  },
  {
    "id": "BGD",
    "value": 869217
  },
  {
    "id": "BGR",
    "value": 645961
  },
  {
    "id": "BHS",
    "value": 711292
  },
  {
    "id": "BIH",
    "value": 20918
  },
  {
    "id": "BLR",
    "value": 305225
  },
  {
    "id": "BLZ",
    "value": 2306
  },
  {
    "id": "BOL",
    "value": 977162
  },
  {
    "id": "BRN",
    "value": 78156
  },
  {
    "id": "BTN",
    "value": 954822
  },
  {
    "id": "BWA",
    "value": 198886
  },
  {
    "id": "CAF",
    "value": 535532
  },
  {
    "id": "CAN",
    "value": 765073
  },
  {
    "id": "CHE",
    "value": 578384
  },
  {
    "id": "CHL",
    "value": 176278
  },
  {
    "id": "CHN",
    "value": 136977
  },
  {
    "id": "CIV",
    "value": 698628
  },
  {
    "id": "CMR",
    "value": 615399
  },
  {
    "id": "COG",
    "value": 987983
  },
  {
    "id": "COL",
    "value": 969628
  },
  {
    "id": "CRI",
    "value": 333067
  },
  {
    "id": "CUB",
    "value": 696271
  },
  {
    "id": "-99",
    "value": 263399
  },
  {
    "id": "CYP",
    "value": 528220
  },
  {
    "id": "CZE",
    "value": 472102
  },
  {
    "id": "DEU",
    "value": 852702
  },
  {
    "id": "DJI",
    "value": 989921
  },
  {
    "id": "DNK",
    "value": 390299
  },
  {
    "id": "DOM",
    "value": 720319
  },
  {
    "id": "DZA",
    "value": 733648
  },
  {
    "id": "ECU",
    "value": 548807
  },
  {
    "id": "EGY",
    "value": 115866
  },
  {
    "id": "ERI",
    "value": 808039
  },
  {
    "id": "ESP",
    "value": 152251
  },
  {
    "id": "EST",
    "value": 61050
  },
  {
    "id": "ETH",
    "value": 857417
  },
  {
    "id": "FIN",
    "value": 272732
  },
  {
    "id": "FJI",
    "value": 448048
  },
  {
    "id": "FLK",
    "value": 10919
  },
  {
    "id": "FRA",
    "value": 786510
  },
  {
    "id": "GAB",
    "value": 5466
  },
  {
    "id": "GBR",
    "value": 604427
  },
  {
    "id": "GEO",
    "value": 760241
  },
  {
    "id": "GHA",
    "value": 674575
  },
  {
    "id": "GIN",
    "value": 779610
  },
  {
    "id": "GMB",
    "value": 81267
  },
  {
    "id": "GNB",
    "value": 459316
  },
  {
    "id": "GNQ",
    "value": 251775
  },
  {
    "id": "GRC",
    "value": 275097
  },
  {
    "id": "GTM",
    "value": 886237
  },
  {
    "id": "GUY",
    "value": 285395
  },
  {
    "id": "HND",
    "value": 497257
  },
  {
    "id": "HRV",
    "value": 165991
  },
  {
    "id": "HTI",
    "value": 192393
  },
  {
    "id": "HUN",
    "value": 677013
  },
  {
    "id": "IDN",
    "value": 883531
  },
  {
    "id": "IND",
    "value": 547308
  },
  {
    "id": "IRL",
    "value": 514983
  },
  {
    "id": "IRN",
    "value": 122363
  },
  {
    "id": "IRQ",
    "value": 363499
  },
  {
    "id": "ISL",
    "value": 551635
  },
  {
    "id": "ISR",
    "value": 32472
  },
  {
    "id": "ITA",
    "value": 636447
  },
  {
    "id": "JAM",
    "value": 388962
  },
  {
    "id": "JOR",
    "value": 626614
  },
  {
    "id": "JPN",
    "value": 855474
  },
  {
    "id": "KAZ",
    "value": 249242
  },
  {
    "id": "KEN",
    "value": 47772
  },
  {
    "id": "KGZ",
    "value": 247036
  },
  {
    "id": "KHM",
    "value": 673931
  },
  {
    "id": "OSA",
    "value": 49264
  },
  {
    "id": "KWT",
    "value": 570794
  },
  {
    "id": "LAO",
    "value": 534200
  },
  {
    "id": "LBN",
    "value": 864794
  },
  {
    "id": "LBR",
    "value": 695317
  },
  {
    "id": "LBY",
    "value": 748189
  },
  {
    "id": "LKA",
    "value": 944004
  },
  {
    "id": "LSO",
    "value": 654182
  },
  {
    "id": "LTU",
    "value": 716993
  },
  {
    "id": "LUX",
    "value": 997637
  },
  {
    "id": "LVA",
    "value": 326921
  },
  {
    "id": "MAR",
    "value": 447684
  },
  {
    "id": "MDA",
    "value": 792045
  },
  {
    "id": "MDG",
    "value": 608115
  },
  {
    "id": "MEX",
    "value": 371804
  },
  {
    "id": "MKD",
    "value": 726399
  },
  {
    "id": "MLI",
    "value": 961896
  },
  {
    "id": "MMR",
    "value": 106553
  },
  {
    "id": "MNE",
    "value": 199624
  },
  {
    "id": "MNG",
    "value": 875089
  },
  {
    "id": "MOZ",
    "value": 429997
  },
  {
    "id": "MRT",
    "value": 747209
  },
  {
    "id": "MWI",
    "value": 359345
  },
  {
    "id": "MYS",
    "value": 956678
  },
  {
    "id": "NAM",
    "value": 217373
  },
  {
    "id": "NCL",
    "value": 437322
  },
  {
    "id": "NER",
    "value": 287811
  },
  {
    "id": "NGA",
    "value": 548099
  },
  {
    "id": "NIC",
    "value": 956317
  },
  {
    "id": "NLD",
    "value": 919004
  },
  {
    "id": "NOR",
    "value": 669739
  },
  {
    "id": "NPL",
    "value": 581401
  },
  {
    "id": "NZL",
    "value": 251173
  },
  {
    "id": "OMN",
    "value": 184618
  },
  {
    "id": "PAK",
    "value": 839880
  },
  {
    "id": "PAN",
    "value": 239145
  },
  {
    "id": "PER",
    "value": 522252
  },
  {
    "id": "PHL",
    "value": 384226
  },
  {
    "id": "PNG",
    "value": 666906
  },
  {
    "id": "POL",
    "value": 909003
  },
  {
    "id": "PRI",
    "value": 280875
  },
  {
    "id": "PRT",
    "value": 118268
  },
  {
    "id": "PRY",
    "value": 102947
  },
  {
    "id": "QAT",
    "value": 3184
  },
  {
    "id": "ROU",
    "value": 853059
  },
  {
    "id": "RUS",
    "value": 192122
  },
  {
    "id": "RWA",
    "value": 283844
  },
  {
    "id": "ESH",
    "value": 868883
  },
  {
    "id": "SAU",
    "value": 313812
  },
  {
    "id": "SDN",
    "value": 36865
  },
  {
    "id": "SDS",
    "value": 459856
  },
  {
    "id": "SEN",
    "value": 749464
  },
  {
    "id": "SLB",
    "value": 643620
  },
  {
    "id": "SLE",
    "value": 577781
  },
  {
    "id": "SLV",
    "value": 718829
  },
  {
    "id": "ABV",
    "value": 17678
  },
  {
    "id": "SOM",
    "value": 774321
  },
  {
    "id": "SRB",
    "value": 642320
  },
  {
    "id": "SUR",
    "value": 721735
  },
  {
    "id": "SVK",
    "value": 97060
  },
  {
    "id": "SVN",
    "value": 214792
  },
  {
    "id": "SWZ",
    "value": 237346
  },
  {
    "id": "SYR",
    "value": 136622
  },
  {
    "id": "TCD",
    "value": 304950
  },
  {
    "id": "TGO",
    "value": 34756
  },
  {
    "id": "THA",
    "value": 556879
  },
  {
    "id": "TJK",
    "value": 235502
  },
  {
    "id": "TKM",
    "value": 789416
  },
  {
    "id": "TLS",
    "value": 566879
  },
  {
    "id": "TTO",
    "value": 114851
  },
  {
    "id": "TUN",
    "value": 499923
  },
  {
    "id": "TUR",
    "value": 754305
  },
  {
    "id": "TWN",
    "value": 786550
  },
  {
    "id": "TZA",
    "value": 826787
  },
  {
    "id": "UGA",
    "value": 450851
  },
  {
    "id": "UKR",
    "value": 175778
  },
  {
    "id": "URY",
    "value": 840853
  },
  {
    "id": "USA",
    "value": 436426
  },
  {
    "id": "UZB",
    "value": 597823
  },
  {
    "id": "VEN",
    "value": 204135
  },
  {
    "id": "VNM",
    "value": 557079
  },
  {
    "id": "VUT",
    "value": 81326
  },
  {
    "id": "PSE",
    "value": 53569
  },
  {
    "id": "YEM",
    "value": 184629
  },
  {
    "id": "ZAF",
    "value": 356985
  },
  {
    "id": "ZMB",
    "value": 496448
  },
  {
    "id": "ZWE",
    "value": 711071
  },
  {
    "id": "KOR",
    "value": 352190
  }
]
export default function Geography() {
  return (
    <Box sx={{ height: '75vh' }}> <ResponsiveChoropleth /* or Choropleth for fixed dimensions */
        data={data}
        features={geo.features} 
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        colors="nivo"
        domain={[0, 1000000]}
        unknownColor="#666666"
        label="properties.name"
        valueFormat=".2s"
        enableGraticule={true}
        graticuleLineColor="#dddddd"
        borderWidth={0.5}
        borderColor="#152538"
        legends={[
            {
                anchor: 'bottom-left',
                direction: 'column',
                justify: true,
                translateX: 20,
                translateY: -100,
                itemsSpacing: 0,
                itemWidth: 94,
                itemHeight: 18,
                itemDirection: 'left-to-right',
                itemTextColor: '#444444',
                itemOpacity: 0.85,
                symbolSize: 18
            }
        ]}
    /></Box>
  )
}
