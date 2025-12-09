const { build } = require('gluegun')

async function run(argv) {
  const cli = build()
    .brand('secgen')
    .src(__dirname)
    .help()
    .version()
    .create()

  const toolbox = await cli.run(argv)
  return toolbox
}

module.exports = { run }
