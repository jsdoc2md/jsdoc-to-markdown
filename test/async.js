import { strict as a } from 'assert'
import jsdoc2md from 'jsdoc-to-markdown'

const [test, only, skip] = [new Map(), new Map(), new Map()]
const inputFile = 'test/fixture/ignore.js'

test.set('.render({ files })', function () {
  return jsdoc2md.render({ files: inputFile })
    .then(result => a.ok(/a visible global/.test(result)))
})

test.set('.render({ data })', function () {
  const data = [
    {
      id: 'visible',
      longname: 'visible',
      name: 'visible',
      kind: 'member',
      scope: 'global',
      description: 'a visible global',
      meta: {
        lineno: 4,
        filename: 'ignore.js'
      },
      order: 0
    },
    {
      id: 'invisible',
      longname: 'invisible',
      name: 'invisible',
      kind: 'member',
      scope: 'global',
      description: 'an ignored global',
      ignore: true,
      meta: {
        lineno: 10,
        filename: 'ignore.js'
      },
      order: 1
    }
  ]
  return jsdoc2md.render({ data: data })
    .then(result => a.ok(/a visible global/.test(result)))
})

test.set('.render({ files, heading-depth: 4 })', function () {
  return jsdoc2md.render({ files: inputFile, 'heading-depth': 4 })
    .then(result => a.ok(/#### visible/.test(result)))
})

test.set('.render({ files, param-list-format: list })', function () {
  const inputFile = 'test/fixture/params.js'
  return jsdoc2md.render({ files: inputFile, 'param-list-format': 'list' })
    .then(result => a.ok(/- one/.test(result)))
})

test.set('.render({ source }) preserves NaN parameter defaults (#170)', async function () {
  const source = `/**
   * @param {number} arg1=-1.23 - First argument
   * @param {number} arg2=Infinity - Second argument
   * @param {number} arg3=NaN - Third argument
   */
  function example (arg1, arg2, arg3) {}`
  const result = await jsdoc2md.render({ source, 'no-cache': true })
  a.ok(result.includes('| arg1 | <code>number</code> | <code>-1.23</code> |'))
  a.ok(result.includes('| arg2 | <code>number</code> | <code>Infinity</code> |'))
  a.ok(result.includes('| arg3 | <code>number</code> | <code>NaN</code> |'))
})

test.set('.getTemplateData({ source }) distinguishes optional NaN from null', async function () {
  const source = `/**
   * @param {number} value=null - Compare with value=NaN
   * @param {number} [ other = NaN ] - Optional argument
   * @param {number} zero=0
   * @param {boolean} flag=false
   * @param {number} plain
   */
  function example (value, other, zero, flag, plain) {}`
  const [doc] = await jsdoc2md.getTemplateData({ source, 'no-cache': true })
  a.deepStrictEqual(doc.params.map(param => param.defaultvalue), [null, 'NaN', 0, false, undefined])
})

test.set('.getTemplateData({ source }) keeps defaults in order for repeated parameter names', async function () {
  const source = `/**
   * @param {number} [value=null] - First entry
   * @param {number} [value=NaN] - Second entry
   */
  function example (value) {}`
  const [doc] = await jsdoc2md.getTemplateData({ source, 'no-cache': true })
  a.deepStrictEqual(doc.params.map(param => param.defaultvalue), [null, 'NaN'])
})

test.set('.getTemplateData({ files })', function () {
  return jsdoc2md.getTemplateData({ files: inputFile })
    .then(result => a.ok(result[0].id))
})

test.set('.getJsdocData({ files })', function () {
  return jsdoc2md.getJsdocData({ files: inputFile })
    .then(result => a.ok(result[0].longname))
})

test.set('.render({ files, noCache })', function () {
  return jsdoc2md.render({ files: inputFile, noCache: true })
    .then(result => a.ok(/a visible global/.test(result)))
})

test.set('.render({ data, noCache })', function () {
  const data = [
    {
      id: 'visible',
      longname: 'visible',
      name: 'visible',
      kind: 'member',
      scope: 'global',
      description: 'a visible global',
      meta: {
        lineno: 4,
        filename: 'ignore.js'
      },
      order: 0
    },
    {
      id: 'invisible',
      longname: 'invisible',
      name: 'invisible',
      kind: 'member',
      scope: 'global',
      description: 'an ignored global',
      ignore: true,
      meta: {
        lineno: 10,
        filename: 'ignore.js'
      },
      order: 1
    }
  ]
  return jsdoc2md.render({ data: data, noCache: true })
    .then(result => a.ok(/a visible global/.test(result)))
})

test.set('.render({ files, heading-depth: 4, noCache })', function () {
  return jsdoc2md.render({ files: inputFile, 'heading-depth': 4, noCache: true })
    .then(result => a.ok(/#### visible/.test(result)))
})

test.set('.render({ files, param-list-format: list, noCache })', function () {
  const inputFile = 'test/fixture/params.js'
  return jsdoc2md.render({ files: inputFile, 'param-list-format': 'list', noCache: true })
    .then(result => a.ok(/- one/.test(result)))
})

test.set('.getTemplateData({ files, noCache })', function () {
  return jsdoc2md.getTemplateData({ files: inputFile, noCache: true })
    .then(result => a.ok(result[0].id))
})

test.set('.getJsdocData({ files, noCache })', function () {
  return jsdoc2md.getJsdocData({ files: inputFile, noCache: true })
    .then(result => a.ok(result[0].longname))
})

test.set('.getNamepaths()', function () {
  return jsdoc2md.getNamepaths({ files: 'test/fixture/ignore.js' })
    .then(namepaths => {
      a.deepStrictEqual(namepaths.member, [
        'visible',
        'invisible'
      ])
    })
})

test.set('.clear()', function () {
  return jsdoc2md.clear()
})

test.set('.render({ files, send })', function () {
  return jsdoc2md.render({ files: inputFile, send: true })
    .then(result => a.ok(/a visible global/.test(result)))
})

export { test, only, skip }

