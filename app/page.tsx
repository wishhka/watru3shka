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
    { id: 1, title: 'Inspiration', image: '' },
    { id: 2, title: 'Minimalism', image: '' },
    { id: 3, title: 'Aesthetic', image: '' },
    { id: 4, title: 'Photography', image: '' },
    { id: 5, title: 'Architecture', image: '' },
    { id: 6, title: 'My ideas', image: '' },
    { id: 7, title: 'Details', image: '' },
    { id: 8, title: 'Design', image: '' },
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
          <a href="#">Главная</a>
          <a href="#collection">Коллекция</a>
        </nav>

        <input
          className="search"
          placeholder="Поиск идей..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button className="addButton" onClick={addPin}>
          + Добавить
        </button>
      </header>

      <main>

        <section className="hero">
          <p className="label">YOUR PERSONAL SPACE</p>

          <h1>
            Collect your<br />
            <span>inspiration.</span>
          </h1>

          <p className="heroText">
            Собирай идеи, сохраняй красивые моменты
            и создавай собственную коллекцию.
          </p>
        </section>

        <section id="collection">

          <div className="sectionHeader">
            <h2>Твоя коллекция</h2>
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