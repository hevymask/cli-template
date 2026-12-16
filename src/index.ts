import { defineCommand, runMain } from "citty"
import { intro, outro, text } from "@clack/prompts"
import { log } from "./lib/log.ts"
import z from "zod"

// This is just an example of how to use
async function greet() {
  intro("Welcome to the CLI template")

  const nameSchema = z.string().min(1)
  const name = await text({
    message: "What's your name?",
    placeholder: "Enter your name",
    validate: (value) => {
      if (nameSchema.safeParse(value).error) {
        return "Please enter a valid name."
      }
    }
  })

  const validatedName = nameSchema.parse(name)
  outro(`Hello, ${validatedName}!`)
}

log('This log is a test', 'Info')

runMain(defineCommand({
  subCommands: {
    greet: defineCommand({
      run: async () => {
        await greet()
      }
    })
  }
}))
