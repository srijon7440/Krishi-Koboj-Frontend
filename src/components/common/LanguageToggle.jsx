function LanguageToggle({ language, setLanguage }) {
  const isBangla = language === 'bn'

  return (
    <div className="language-toggle" aria-label="Choose language">
      <button
        type="button"
        className={isBangla ? 'active' : ''}
        aria-pressed={isBangla}
        onClick={() => setLanguage('bn')}
      >
        বাংলা
      </button>

      <button
        type="button"
        className={!isBangla ? 'active' : ''}
        aria-pressed={!isBangla}
        onClick={() => setLanguage('en')}
      >
        EN
      </button>
    </div>
  )
}

export default LanguageToggle
