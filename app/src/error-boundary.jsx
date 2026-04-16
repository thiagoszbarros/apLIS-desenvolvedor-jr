import { Component } from 'react'
import { withTranslation } from 'react-i18next'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    const { t } = this.props
    return (
      <div role="alert" className="error-screen">
        <h1>{t('errors.unexpected')}</h1>
        <button type="button" className="btn btn-secondary" onClick={() => window.location.reload()}>
          {t('errors.reload')}
        </button>
      </div>
    )
  }
}

export default withTranslation()(ErrorBoundary)
