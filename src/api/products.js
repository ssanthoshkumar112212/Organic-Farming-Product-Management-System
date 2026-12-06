const endpoint = '/api/organic-products'

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        },
    })

    // DELETE returns 204 No Content.
    if (response.status === 204) {
        return null
    }

    const contentType = response.headers.get('content-type') || ''
    const body = contentType.includes('json')
        ? await response.json()
        : await response.text()

    if (!response.ok) {
        const message =
            body?.detail ||
            body?.message ||
            body?.title ||
            (typeof body === 'string' ? body : `Request failed with status ${response.status}`)

        throw new Error(message)
    }

    return body
}

export function getProducts() {
    return request(endpoint)
}

export function createProduct(product) {
    return request(endpoint, {
        method: 'POST',
        body: JSON.stringify(product),
    })
}

export function updateProduct(id, product) {
    return request(`${endpoint}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(product),
    })
}

export function deleteProduct(id) {
    return request(`${endpoint}/${id}`, {
        method: 'DELETE',
    })
}