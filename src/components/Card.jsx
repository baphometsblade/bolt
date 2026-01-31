import React from 'react'
import PropTypes from 'prop-types'

const formatStatLabel = (label) =>
  label.replace(/([A-Z])/g, ' $1').replace(/^./, (text) => text.toUpperCase())

function Card({
  type,
  name,
  stats,
  specialMove,
  description,
  icon,
  isSelected,
  disabled,
  onClick,
  mode,
  currentHealth,
  bonusAttack,
  bonusDefense,
  showBonuses,
}) {
  return (
    <article
      className={`card card--${type} card--${mode} ${
        isSelected ? 'card--selected' : ''
      } ${disabled ? 'card--disabled' : ''}`}
      onClick={disabled ? undefined : onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(event) => {
        if (!onClick || disabled) return
        if (event.key === 'Enter' || event.key === ' ') {
          onClick()
        }
      }}
    >
      <div className="card__header">
        <span className="card__icon" aria-hidden="true">
          {icon}
        </span>
        <div>
          <p className="card__type">{type}</p>
          <h3>{name}</h3>
        </div>
      </div>
      <p className="card__description">{description}</p>
      <ul className="card__stats">
        {Object.entries(stats).map(([key, value]) => (
          <li key={key}>
            <span>{formatStatLabel(key)}</span>
            <strong>{value}</strong>
          </li>
        ))}
        {typeof currentHealth === 'number' && (
          <li>
            <span>Current Health</span>
            <strong>{currentHealth}</strong>
          </li>
        )}
      </ul>
      {showBonuses && (
        <div className="card__bonuses">
          <span>+{bonusAttack} atk</span>
          <span>+{bonusDefense} def</span>
        </div>
      )}
      {specialMove && <p className="card__special">Special Move: {specialMove}</p>}
    </article>
  )
}

Card.propTypes = {
  type: PropTypes.oneOf(['teddy', 'action', 'equipment']).isRequired,
  name: PropTypes.string.isRequired,
  stats: PropTypes.object.isRequired,
  specialMove: PropTypes.string,
  description: PropTypes.string,
  icon: PropTypes.string,
  isSelected: PropTypes.bool,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  mode: PropTypes.oneOf(['hand', 'field']),
  currentHealth: PropTypes.number,
  bonusAttack: PropTypes.number,
  bonusDefense: PropTypes.number,
  showBonuses: PropTypes.bool,
}

Card.defaultProps = {
  description: '',
  icon: '🧸',
  isSelected: false,
  disabled: false,
  onClick: null,
  mode: 'hand',
  currentHealth: undefined,
  bonusAttack: 0,
  bonusDefense: 0,
  showBonuses: false,
  specialMove: undefined,
}

export default Card
