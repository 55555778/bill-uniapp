import presetWeapp from 'unocss-preset-weapp'
import { extractorAttributify, transformerClass } from 'unocss-preset-weapp/transformer'

const { presetWeappAttributify, transformerAttributify } = extractorAttributify()

export default {
  presets: [
    // https://github.com/MellowCo/unocss-preset-weapp
    presetWeapp(),
    // attributify autocomplete
    presetWeappAttributify(),
  ],
  shortcuts: [
    {
      'border-base': 'border border-gray-500_10',
      'color-base': 'color text-gray-500',
      center: 'flex justify-center items-center',
      tcenter: 'flex items-center',
      gray: 'color-#8C8C8C text-24rpx',
      default: 'color-#333639 text-28rpx font-400',
      ccenter: 'flex flex-col justify-center items-center',
      default_primary: 'color-#0094E4 text-24rpx font-400',
      ellipsis: 'text-ellipsis whitespace-nowrap overflow-hidden',
      default_border: ' color-#333639 h56rpx box-border center border-2rpx border-solid rd-40rpx ',
      disabledBtn: 'color-#BFBFBF! bg-#F5F5F5!  border-#D9D9D9!',
      'f-c-c': 'flex items-center justify-center',
    },
  ],
  rules: [
    ['p', ([, size]) => ({ padding: `${size}rpx` })],
    ['m', ([, size]) => ({ margin: `${size}rpx` })],
    [
      'n-shadow',
      {
        'box-shadow': 'rgba(191, 191, 191, 0.5) 0px 2px 4px',
      },
    ],
    [
      'login-shadow',
      {
        'box-shadow': '0px 9px 28px 8px rgba(0, 0, 0, 0.1), 0px 6px 16px 0px rgba(0, 0, 0, 0.1), 0px 3px 6px -4px rgba(0, 0, 0, 0.1)',
      },
    ],
    ['bg-div', { 'background-image': 'linear-gradient(to top, #fff1eb 0%, #ace0f9 100%)' }],
  ],

  transformers: [
    // https://github.com/MellowCo/unocss-preset-weapp/tree/main/src/transformer/transformerAttributify
    transformerAttributify(),

    // https://github.com/MellowCo/unocss-preset-weapp/tree/main/src/transformer/transformerClass
    transformerClass(),
  ],
}
