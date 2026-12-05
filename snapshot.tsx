import Home from '@/pages/index'

if('renders homepage unchanded', () => {
    const { container } = render(<Home />)
    expect(container).toMatchSnapshot()
})