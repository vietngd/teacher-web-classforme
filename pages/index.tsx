
const Home = () => {
  return <></>
}

export async function getServerSideProps(context: any) {
  const { req, res } = context
  const token = req?.cookies?.token
  const hostDomain = req?.headers?.host
  return {
    redirect: {
      permanent: true,
      destination: `${hostDomain.includes('localhost') ? 'http' : 'https'}://${hostDomain}/account/calendar`,
    },
  }
}
export default Home
