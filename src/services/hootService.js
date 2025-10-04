const BASE_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

async function index() {
  try {
    const response = await fetch(`${BASE_URL}/hoots`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to fetch hoots');
    return await response.json();
  } catch (error) {
    console.error('hootService.index error:', error);
    throw error;
  }
}

async function create(hootFormData) {
  try {
    const response = await fetch(`${BASE_URL}/hoots`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(hootFormData),
    });
    if (!response.ok) throw new Error('Failed to create hoot');
    return await response.json();
  } catch (error) {
    console.error('hootService.create error:', error);
    throw error;
  }
}

async function show(hootId) {
  try {
    const response = await fetch(`${BASE_URL}/hoots/${hootId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to fetch hoot');
    return await response.json();
  } catch (error) {
    console.error('hootService.show error:', error);
    throw error;
  }
}

async function update(hootId, hootFormData) {
  try {
    const response = await fetch(`${BASE_URL}/hoots/${hootId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(hootFormData),
    });
    if (!response.ok) throw new Error('Failed to update hoot');
    return await response.json();
  } catch (error) {
    console.error('hootService.update error:', error);
    throw error;
  }
}

async function deleteHoot(hootId) {
  try {
    const response = await fetch(`${BASE_URL}/hoots/${hootId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to delete hoot');
    return await response.json();
  } catch (error) {
    console.error('hootService.deleteHoot error:', error);
    throw error;
  }
}

async function createComment(hootId, commentFormData) {
  try {
    const response = await fetch(`${BASE_URL}/hoots/${hootId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(commentFormData),
    });
    if (!response.ok) throw new Error('Failed to create comment');
    return await response.json();
  } catch (error) {
    console.error('hootService.createComment error:', error);
    throw error;
  }
}

async function updateComment(hootId, commentId, commentFormData) {
  try {
    const response = await fetch(`${BASE_URL}/hoots/${hootId}/comments/${commentId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(commentFormData),
    });
    if (!response.ok) throw new Error('Failed to update comment');
    return await response.json();
  } catch (error) {
    console.error('hootService.updateComment error:', error);
    throw error;
  }
}

async function deleteComment(hootId, commentId) {
  try {
    const response = await fetch(`${BASE_URL}/hoots/${hootId}/comments/${commentId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!response.ok) throw new Error('Failed to delete comment');
    return await response.json();
  } catch (error) {
    console.error('hootService.deleteComment error:', error);
    throw error;
  }
}

export {
  index,
  create,
  show,
  update,
  deleteHoot,
  createComment,
  updateComment,
  deleteComment,
};