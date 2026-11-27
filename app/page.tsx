'use client'

import { useState } from 'react'
import './globals.css'

type Pin = {
  id: number
  title: string
  image: string
}

export default function Home() {
  const [pins, setPins] = useState<Pin[]>([
    { id: 1, title: 'spiky mugs', image: '5176832f8876494bf7a87528a82dd0e0.jpg' },
    { id: 2, title: 'anime', image: '145ef3506b6b2a94b8540f4088da2b4a.jpg' },
    { id: 3, title: 'things', image: '30ca021d32cdf0cc1e4a8a0c7c61cfe1.jpg' },
    { id: 4, title: 'photography', image: 'b86fbb93e94446737d97ccdecf77482a.jpg' },
    { id: 5, title: 'fishnet tights', image: '9ed41a6a76d47d17ecf3b370f7f89746.jpg' },
    { id: 6, title: 'my ideas', image: 'a17494a4909994bf91e75cb77ede63f4.jpg' },
    { id: 7, title: 'details', image: '026c01574334b572de09af3eada02e97.jpg' },
    { id: 8, title: 'design', image: '187d8848db363782933a5f5e2b3470a5.jpg' },
  ])

  const [search, setSearch] = useState('')
  const [likes, setLikes] = useState<number[]>([])

  const addPin = () => {
    const title = prompt('Название карточки:')

    if (!title?.trim()) return

    setPins([
      ...pins,
      {
        id: Date.now(),
        title,
        image: '',
      },
    ])
  }

  const toggleLike = (id: number) => {
    setLikes(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const filteredPins = pins.filter(pin =>
    pin.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">

      <header className="header">
        <a href="#" className="logo">grey<span>.</span></a>

        <nav>
          <a href="#">главная</a>
          <a href="#collection">коллекция</a>
        </nav>

        <input
          className="search"
          placeholder="Поиск идей..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button className="addButton" onClick={addPin}>
          + добавить
        </button>
      </header>

      <main>

        <section className="hero">
          <p className="label">YOUR PERSONAL SPACE</p>

          <h1>
            Collect your<br />
            <span>pin.</span>
          </h1>

          <p className="heroText">
            Собирай идеи, сохраняй красивые моменты
            и создавай собственную коллекцию.
          </p>
        </section>

        <section id="collection">

          <div className="sectionHeader">
            <h2>твоя коллекция</h2>
            <span>{filteredPins.length} публикаций</span>
          </div>

          <div className="gallery">

            {filteredPins.map((pin, index) => (
              <article className="pin" key={pin.id}>

                <div className={`pinImage image${index % 4}`}>

                  {pin.image && (
                    <img src={pin.image} alt={pin.title} />
                  )}

                  {!pin.image && (
                    <span className="placeholder">IMAGE</span>
                  )}

                  <button
                    className="heart"
                    onClick={() => toggleLike(pin.id)}
                  >
                    {likes.includes(pin.id) ? '♥' : '♡'}
                  </button>

                </div>

                <div className="pinInfo">
                  <h3>{pin.title}</h3>
                  <p>saved inspiration</p>
                </div>

              </article>
            ))}

          </div>

          {filteredPins.length === 0 && (
            <p className="empty">Ничего не найдено...</p>
          )}

        </section>

      </main>

      <footer>
        <h2>grey.</h2>
        <p>collect what you love.</p>
      </footer>

    </div>
  )
}