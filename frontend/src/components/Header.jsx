import { Component } from 'react'

export default class Header extends Component {
  render() {
    return (
      <header className="bg-black px-6 py-4 text-white">
        <h1 className="text-3xl font-bold text-orange-500">SmartStage</h1>
        <h2 className="mt-1 text-lg text-orange-300">list des stage disponible</h2>
      </header>
    )
  }
}
