const IMGUR_UPLOAD_URL = 'https://api.imgur.com/3/image'

export async function uploadToImgur(file, clientId) {
  if (!clientId) {
    throw new Error('Missing Imgur Client ID')
  }

  const formData = new FormData()
  formData.append('image', file)

  const response = await fetch(IMGUR_UPLOAD_URL, {
    method: 'POST',
    headers: {
      Authorization: `Client-ID ${clientId}`,
    },
    body: formData,
  })

  if (!response.ok) {
    throw new Error('Imgur upload failed')
  }

  const payload = await response.json()
  return payload.data.link
}
