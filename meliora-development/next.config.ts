import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const configuredSiteURL = (() => {
  const publicURL = process.env.NEXT_PUBLIC_SITE_URL
  if (!publicURL) return undefined

  try {
    return new URL(publicURL)
  } catch {
    return undefined
  }
})()

if (process.env.NODE_ENV === 'production' && !configuredSiteURL) {
  throw new Error('NEXT_PUBLIC_SITE_URL must be a valid public URL in production.')
}

const nextConfig: NextConfig = {
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
  output: 'standalone',
  images: {
    loader: 'custom',
    loaderFile: './figma-image-loader.ts',
  },
  // Dev-only - ignored by `next build`.
  allowedDevOrigins: configuredSiteURL ? [configuredSiteURL.hostname] : [],
  // Prerender source maps add ~100 MB per static build worker
  enablePrerenderSourceMaps: false,
  experimental: {
    // Caps static build workers (~250-380 MB each) to lower `next build` peak memory
    cpus: 2,
    serverActions: {
      allowedOrigins: configuredSiteURL ? [configuredSiteURL.host] : [],
    },
  },
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
