interface Props {
  statusCode?: number
}

export default function Error({ statusCode }: Props) {
  return (
    <div style={{ textAlign: 'center', padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>{statusCode ?? 'Error'}</h1>
      <p>
        {statusCode === 404
          ? 'Page not found.'
          : 'An unexpected error has occurred.'}
      </p>
      <a href="/" style={{ color: '#92400e' }}>Go home</a>
    </div>
  )
}

Error.getInitialProps = ({ res, err }: { res?: { statusCode: number }; err?: { statusCode?: number } }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return { statusCode }
}
