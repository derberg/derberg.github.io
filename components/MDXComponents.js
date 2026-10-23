/* eslint-disable react/display-name */
import { useMemo } from 'react'
import { getMDXComponent } from 'mdx-bundler/client'
import Image from './Image'
import YouTube from 'react-youtube-embed'
import CustomLink from './Link'
import TOCInline from './TOCInline'
import Pre from './Pre'
import PullQuote from './PullQuote'
import KeyPoint from './KeyPoint'
import { BlogNewsletterForm } from './NewsletterForm'

export const MDXComponents = {
  YouTube,
  Image,
  TOCInline,
  PullQuote,
  KeyPoint,
  a: CustomLink,
  pre: Pre,
  BlogNewsletterForm: BlogNewsletterForm,
  wrapper: ({ components, layout, ...rest }) => {
    const Layout = require(`../layouts/${layout}`).default
    return <Layout {...rest} />
  },
}

export const MDXLayoutRenderer = ({ layout, mdxSource, ...rest }) => {
  const MDXLayout = useMemo(() => getMDXComponent(mdxSource), [mdxSource])

  return <MDXLayout layout={layout} components={MDXComponents} {...rest} />
}
