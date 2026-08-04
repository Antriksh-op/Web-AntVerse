import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return new NextResponse('GITHUB_TOKEN not configured on server.', { status: 500 });
  }

  try {
    // 1. Fetch latest release info
    const releaseRes = await fetch('https://api.github.com/repos/Antriksh-op/Prject-Veil/releases/latest', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/vnd.github.v3+json',
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    if (!releaseRes.ok) {
      console.error('Failed to fetch release:', await releaseRes.text());
      return new NextResponse('Release not found', { status: 404 });
    }

    const releaseData = await releaseRes.json();
    const exeAsset = releaseData.assets?.find((asset: any) => asset.name.endsWith('.exe'));

    if (!exeAsset) {
      return new NextResponse('No .exe asset found in latest release', { status: 404 });
    }

    // 2. Fetch the asset to get the AWS S3 redirect URL
    // GitHub redirects API asset requests to a short-lived authenticated S3 download URL
    const assetRes = await fetch(exeAsset.url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/octet-stream',
      },
      redirect: 'manual' // We want to catch the redirect!
    });

    // If GitHub gave us a redirect (302) to the S3 bucket
    if (assetRes.status === 302 || assetRes.status === 301) {
      const downloadUrl = assetRes.headers.get('location');
      if (downloadUrl) {
        return NextResponse.redirect(downloadUrl);
      }
    }

    // If GitHub returns the stream directly (unlikely for assets, but possible)
    if (assetRes.ok) {
      const headers = new Headers(assetRes.headers);
      headers.set('Content-Disposition', `attachment; filename="${exeAsset.name}"`);
      return new NextResponse(assetRes.body, {
        status: 200,
        headers,
      });
    }

    // Fallback if no redirect, or unexpected status
    return new NextResponse('Failed to retrieve download link from GitHub', { status: 500 });
    
  } catch (error) {
    console.error('Download API error:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}
