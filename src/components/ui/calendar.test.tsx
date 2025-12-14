import * as React from 'react'
import renderer from 'react-test-renderer'
import { Calendar } from './calendar'

describe('Calendar', () => {
  it('renders without crashing', () => {
    expect(() => renderer.create(<Calendar />)).not.toThrow()
  })
})
