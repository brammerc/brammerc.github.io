const menu = document.querySelector('.menu')
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false')
    menu.focus()
  }
})

document.querySelectorAll('.flow').forEach(flow => {
  const buttons = flow.querySelectorAll('button')
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button))
    flow.querySelector('p').textContent = button.dataset.note
  }))
})

const dialog = document.querySelector('dialog')
if (dialog) {
  const field = dialog.querySelector('input')
  const answers = dialog.querySelector('#answers')
  const pages = ['/work/',
    '/teaching/', '/resume/', '/about/', '/topics/lanebias/', '/topics/suitbias/', '/archive/', '/connect/',
    ...JSON.parse(document.getElementById('article-links').textContent)]
  let index
  async function passages(url) {
    const response = await fetch(url)
    if (!response.ok) throw new Error(url)
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html')
    const title = doc.querySelector('h1').textContent
    let heading = ''
    const rows = []
    for (const el of doc.querySelectorAll('article h2, article > p, article li')) {
      if (el.matches('h2')) heading = el.id
      else if (!el.matches('.previous,.meta')) rows.push({title, url: url + (heading ? '#' + heading : ''), body: el.textContent.trim(), heading})
    }
    return rows
  }

  const aliases = {llms:'model',llm:'model',models:'model',teach:'taught',teaching:'taught',
    save:'saved',evaluation:'evaluate',rag:'retrieval',experience:'worked',build:'built',
    costs:'cost',hallucinations:'unsupported',clouds:'cloud',claims:'claim',calls:'call'}
  const ignored = new Set('i is you how does do did can your what where which are the on of my in at to about me for with tell and have chris brammer a an'.split(' '))
  function terms(str) {
    return (str.toLowerCase().match(/[a-z0-9]+/g) || [])
      .filter(t => !ignored.has(t)).map(t => aliases[t] || t)
  }
  async function search() {
    answers.textContent = 'Looking through the portfolio…'
    index ||= Promise.allSettled(pages.map(passages))
    const results = await index
    const query = [...new Set(terms(field.value))]
    const matches = results.filter(r => r.status === 'fulfilled').flatMap(r => r.value)
      .map(row => {
        const body = terms(row.body)
        const context = terms(row.title + ' ' + row.heading)
        const score = query.reduce((n,t) => n + (body.includes(t) ? 3 : 0) + (context.includes(t) ? 2 : 0), 0)
        return {...row, score}
      }).filter(row => row.score > 0).sort((a,b) => b.score - a.score)
    answers.replaceChildren()
    if (results.some(r => r.status === 'rejected')) {
      answers.textContent = 'Some pages could not be loaded. Try again when connected.'
      index = null
    } else if (!matches.length) answers.textContent = 'No matching excerpts. Try “claims”, “coaching” or “AWS”.'
    for (const row of matches.slice(0,3)) {
      const link = document.createElement('a')
      link.href = row.url
      link.textContent = row.title + ' →'
      const p = document.createElement('p')
      p.textContent = row.body
      answers.append(link,p)
    }
  }
  document.querySelector('.ask').onclick = () => {dialog.showModal(); field.focus()}
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.querySelector('form').onsubmit = e => {e.preventDefault(); search()}
  dialog.querySelectorAll('.examples button').forEach(button => {
    button.onclick = () => {field.value = button.textContent; search()}
  })
}

const filter = document.querySelector('.topic-filter')
if (filter) {
  const buttons = [...filter.querySelectorAll('button')]
  const list = document.querySelector('.articles')
  const articles = [...list.querySelectorAll('[data-category]')]
  const order = document.querySelector('.roll-tools select')
  const count = document.querySelector('.roll-count')
  function showArchive() {
    const params = new URLSearchParams(location.search)
    const requested = params.get('topic')
    order.value = params.get('order') === 'oldest' ? 'oldest' : 'newest'
    list.replaceChildren(...(order.value === 'oldest' ? [...articles].reverse() : articles))
    const topic = buttons.some(b => b.dataset.topic === requested) ? requested : 'all'
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.topic === topic)))
    let total = 0
    for (const article of articles) {
      article.hidden = topic !== 'all' && article.dataset.category !== topic
      if (!article.hidden) total++
    }
    count.textContent = total + (total === 1 ? ' article' : ' articles')
  }
  function changeArchive(key, value, fallback) {
    const url = new URL(location.href)
    url.hash = ''
    if (value === fallback) url.searchParams.delete(key)
    else url.searchParams.set(key, value)
    history.pushState(null, '', url)
    showArchive()
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') !== 'true') changeArchive('topic', button.dataset.topic, 'all')
  }))
  order.addEventListener('change', () => changeArchive('order', order.value, 'newest'))
  window.addEventListener('popstate', showArchive)
  showArchive()
  filter.hidden = false
  order.hidden = false
}
