const express = require('express')
const cors = require('cors')
const multer = require('multer')
const pdfParse = require('pdf-parse')
const mammoth = require('mammoth')
const XLSX = require('xlsx')
const fetch = require('node-fetch')
require('dotenv').config()

const app = express()
const port = process.env.PORT || 3001

app.use(cors({ origin: '*'}))
app.use(express.json({ limit: '2mb' }))

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } })

async function extractTextFromFile(mimetype, originalname, buffer) {
  const lowerName = (originalname || '').toLowerCase()
  if (mimetype === 'application/pdf' || /\.pdf$/i.test(lowerName)) {
    const data = await pdfParse(buffer)
    return data.text || ''
  }

  if (
    mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    /\.docx$/i.test(lowerName)
  ) {
    const { value } = await mammoth.extractRawText({ buffer })
    return value || ''
  }

  if (
    mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
    mimetype === 'application/vnd.ms-excel' ||
    /\.(xlsx|xls)$/i.test(lowerName)
  ) {
    const workbook = XLSX.read(buffer, { type: 'buffer' })
    let text = ''
    workbook.SheetNames.forEach((sheetName) => {
      const sheet = workbook.Sheets[sheetName]
      if (!sheet) return
      const csv = XLSX.utils.sheet_to_csv(sheet)
      text += `\n\nSheet: ${sheetName}\n` + csv
    })
    return text
  }

  throw new Error('Unsupported file type')
}

function naiveSummarize(text, targetSentences = 5) {
  if (!text) return ''
  const clean = text
    .replace(/\s+/g, ' ')
    .replace(/\[[^\]]*\]/g, '')
    .trim()

  const sentences = clean
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s && s.length > 2)

  if (sentences.length <= targetSentences) {
    return sentences.join(' ')
  }

  const stopwords = new Set('a,an,the,and,or,but,if,while,with,without,in,into,on,at,to,for,from,by,of,as,is,are,was,were,be,been,being,that,this,these,those,it,its,there,here,which,who,whom,whose,what,when,where,why,how,not,can,could,should,would,may,might,will,shall,do,does,did,done,have,has,had,than,then,also,very'.split(','))
  const wordFreq = new Map()
  for (const s of sentences) {
    const words = s.toLowerCase().match(/[a-z0-9]+/g) || []
    for (const w of words) {
      if (stopwords.has(w)) continue
      wordFreq.set(w, (wordFreq.get(w) || 0) + 1)
    }
  }

  const sentenceScores = sentences.map((s) => {
    const words = s.toLowerCase().match(/[a-z0-9]+/g) || []
    let score = 0
    for (const w of words) score += wordFreq.get(w) || 0
    // Prefer shorter, information-dense sentences
    score = score / Math.sqrt(s.length)
    return { s, score }
  })

  sentenceScores.sort((a, b) => b.score - a.score)
  const selected = sentenceScores.slice(0, targetSentences).map((x) => x.s)

  // Preserve original order for readability
  const order = new Map()
  sentences.forEach((s, i) => order.set(s, i))
  selected.sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))

  return selected.join(' ')
}

async function summarizeWithOpenAIIfAvailable(text) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You summarize documents into clear, concise bullet points.' },
          { role: 'user', content: `Summarize the following document into 5-7 short bullet points. Be specific and avoid fluff.\n\n${text.slice(0, 20000)}` },
        ],
        temperature: 0.2,
      }),
    })

    if (!response.ok) {
      const errText = await response.text().catch(() => '')
      console.error('OpenAI API error', response.status, errText)
      return null
    }
    const data = await response.json()
    return data?.choices?.[0]?.message?.content?.trim() || null
  } catch (err) {
    console.error('OpenAI call failed', err)
    return null
  }
}

app.post('/api/summarize', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' })
    }

    const { originalname, mimetype, buffer } = req.file
    const text = await extractTextFromFile(mimetype, originalname, buffer)

    if (!text || text.trim().length === 0) {
      return res.status(422).json({ message: 'Could not extract text from the document' })
    }

    // Try OpenAI, fallback to naive summary
    const aiSummary = await summarizeWithOpenAIIfAvailable(text)
    const summary = aiSummary || naiveSummarize(text, 6)

    return res.json({ summary })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message || 'Failed to process the file' })
  }
})

app.get('/health', (_, res) => res.json({ status: 'ok' }))

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`)
})