import { NextPage } from 'next'
import React from 'react'


interface Props { }

const InvitePage: NextPage<Props> = () => {
  return <></>
}

export async function getServerSideProps(context: any) {
  const { code } = context?.query || {}
  const { req } = context
  const hostDomain = req?.headers?.host
  const prefix = hostDomain.includes('localhost') ? 'http://' : 'https://'
  return {
    redirect: {
      permanent: true,
      destination: `${prefix}${hostDomain}/account/settings/profile?ref_code=${code}`,
    },
  }
}

export default InvitePage
