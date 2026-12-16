import pc from 'picocolors'
import type { Formatter } from 'picocolors/types.d.ts'

function handleLog(headline: string, message: string | string[], pcFormatter: Formatter, ) {
  if (Array.isArray(message)) {
    console.log(`${pcFormatter(headline)} ${message[0]}`)

    const withoutFirstMessage = message.slice(1)
    for (let i = 0; i < withoutFirstMessage.length; i++) {
      console.log(`${' '.repeat(headline.split('').length)} ${withoutFirstMessage[i]}`)
    }

    // Make a space
    console.log()
  } else {
    console.log(`${pcFormatter(headline)} ${message}`)
  }
}

export function log(message: string | string[], type: 'Info' | 'Error') {
  let pcFormatter
  switch (type) {
    case 'Info':
      pcFormatter = pc.bgBlueBright
      break

    case 'Error':
      pcFormatter = pc.bgRedBright
      break
  }

  handleLog(` ${type} `, message, pcFormatter)
}
