import React, { useMemo, useState } from 'react'
import Card from './Card'

const initialHand = [
  {
    id: 'teddy-napper',
    type: 'teddy',
    name: 'Naughty Napper',
    stats: { attack: 5, defense: 3, health: 10, energy: 6 },
    specialMove: 'Pillow Pummel',
    description: 'Deals bonus damage if you played an action last turn.',
    icon: '🧸',
  },
  {
    id: 'action-snack',
    type: 'action',
    name: 'Sneaky Snack',
    stats: { energyCost: 2 },
    description: 'Gain +2 energy and draw courage from sugar rushes.',
    icon: '🍪',
  },
  {
    id: 'equipment-armor',
    type: 'equipment',
    name: 'Teddy Armor',
    stats: { defense: 2 },
    description: 'Equip a teddy to boost defense by +2.',
    icon: '🛡️',
  },
  {
    id: 'teddy-spark',
    type: 'teddy',
    name: 'Sparkle Sitter',
    stats: { attack: 3, defense: 4, health: 12, energy: 5 },
    specialMove: 'Glitter Guard',
    description: 'Heals 2 health to all friendly teddies when played.',
    icon: '✨',
  },
  {
    id: 'action-rush',
    type: 'action',
    name: 'Midnight Mayhem',
    stats: { energyCost: 3 },
    description: 'Deal 2 damage to all opposing teddies (placeholder).',
    icon: '🌙',
  },
]

const drawPile = [
  {
    id: 'equipment-taser',
    type: 'equipment',
    name: 'Cuddle Taser',
    stats: { attack: 2 },
    description: 'Equip a teddy to boost attack by +2.',
    icon: '⚡',
  },
  {
    id: 'teddy-jumper',
    type: 'teddy',
    name: 'Jolly Jumper',
    stats: { attack: 4, defense: 2, health: 9, energy: 4 },
    specialMove: 'Bounce Bash',
    description: 'Costs less energy when you end the turn with spare charge.',
    icon: '🎀',
  },
  {
    id: 'action-lullaby',
    type: 'action',
    name: 'Chaos Lullaby',
    stats: { energyCost: 4 },
    description: 'Restore 4 health to your frontline.',
    icon: '🎵',
  },
]

const maxEnergy = 12

function BattleField() {
  const [energy, setEnergy] = useState(8)
  const [hand, setHand] = useState(initialHand)
  const [field, setField] = useState([])
  const [selectedCardId, setSelectedCardId] = useState(null)
  const [log, setLog] = useState([
    'Welcome Commander! Your teddies await orders.',
  ])

  const selectedCard = useMemo(
    () => hand.find((card) => card.id === selectedCardId),
    [hand, selectedCardId],
  )

  const addLog = (message) => {
    setLog((prev) => [message, ...prev].slice(0, 6))
  }

  const canAffordCard = (card) => {
    if (!card) return false
    if (card.type === 'teddy') return energy >= card.stats.energy
    if (card.type === 'action') return energy >= card.stats.energyCost
    if (card.type === 'equipment') return energy >= 1
    return false
  }

  const playCard = () => {
    if (!selectedCard) return
    if (!canAffordCard(selectedCard)) {
      addLog('Not enough energy to play that card.')
      return
    }

    const cardId = selectedCard.id

    if (selectedCard.type === 'teddy') {
      setEnergy((prev) => prev - selectedCard.stats.energy)
      setField((prev) => [
        ...prev,
        {
          ...selectedCard,
          currentHealth: selectedCard.stats.health,
          bonusAttack: 0,
          bonusDefense: 0,
        },
      ])
      addLog(`${selectedCard.name} joins the frontline!`)
    }

    if (selectedCard.type === 'action') {
      const baseCost = selectedCard.stats.energyCost
      let bonus = 0
      if (cardId === 'action-snack') {
        bonus = 2
        addLog('Sneaky Snack recharges 2 energy.')
      } else if (cardId === 'action-lullaby') {
        setField((prev) =>
          prev.map((teddy) => ({
            ...teddy,
            currentHealth: Math.min(
              teddy.stats.health,
              teddy.currentHealth + 4,
            ),
          })),
        )
        addLog('Chaos Lullaby restores 4 health to the frontline.')
      } else {
        addLog(`${selectedCard.name} rattles the arena.`)
      }
      setEnergy((prev) =>
        Math.min(maxEnergy, Math.max(0, prev - baseCost + bonus)),
      )
    }

    if (selectedCard.type === 'equipment') {
      if (field.length === 0) {
        addLog('No teddies to equip. Summon one first!')
        return
      }
      setEnergy((prev) => Math.max(0, prev - 1))
      setField((prev) => {
        const updated = prev.map((teddy, index) =>
          index === 0
            ? {
                ...teddy,
                bonusAttack:
                  teddy.bonusAttack + (selectedCard.stats.attack || 0),
                bonusDefense:
                  teddy.bonusDefense + (selectedCard.stats.defense || 0),
              }
            : teddy,
        )
        addLog(`${selectedCard.name} equipped to ${updated[0].name}.`)
        return updated
      })
    }

    setHand((prev) => prev.filter((card) => card.id !== cardId))
    setSelectedCardId(null)
  }

  const endTurn = () => {
    setEnergy((prev) => Math.min(maxEnergy, prev + 4))
    const nextCard = drawPile[Math.floor(Math.random() * drawPile.length)]
    setHand((prev) => [...prev, { ...nextCard, id: `${nextCard.id}-${Date.now()}` }])
    addLog('Turn ended. You recharge 4 energy and draw a card.')
  }

  return (
    <section className="battle">
      <div className="battle__status">
        <div className="energy">
          <span className="energy__label">Energy</span>
          <div className="energy__bar">
            <div
              className="energy__fill"
              style={{ width: `${(energy / maxEnergy) * 100}%` }}
            />
          </div>
          <span className="energy__value">{energy} / {maxEnergy}</span>
        </div>
        <div className="battle__actions">
          <button
            type="button"
            className="button button--primary"
            onClick={playCard}
            disabled={!selectedCard || !canAffordCard(selectedCard)}
          >
            Play selected card
          </button>
          <button
            type="button"
            className="button button--ghost"
            onClick={endTurn}
          >
            End turn
          </button>
        </div>
      </div>

      <div className="battle__grid">
        <div className="battle__panel">
          <h2>Frontline</h2>
          {field.length === 0 ? (
            <p className="battle__empty">Summon a teddy to start the chaos.</p>
          ) : (
            <div className="battle__cards">
              {field.map((card) => (
                <Card
                  key={card.id}
                  {...card}
                  mode="field"
                  showBonuses
                />
              ))}
            </div>
          )}
        </div>
        <div className="battle__panel">
          <h2>Command Log</h2>
          <ul className="battle__log">
            {log.map((entry, index) => (
              <li key={`${entry}-${index}`}>{entry}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="battle__panel">
        <div className="battle__hand-header">
          <h2>Your Hand</h2>
          {selectedCard ? (
            <span className="battle__selection">
              Selected: {selectedCard.name}
            </span>
          ) : (
            <span className="battle__selection">Pick a card to play.</span>
          )}
        </div>
        <div className="battle__cards">
          {hand.map((card) => (
            <Card
              key={card.id}
              {...card}
              isSelected={selectedCardId === card.id}
              disabled={!canAffordCard(card)}
              onClick={() => setSelectedCardId(card.id)}
              mode="hand"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BattleField
