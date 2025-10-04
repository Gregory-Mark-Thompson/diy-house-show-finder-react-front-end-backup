import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router';
import * as hootService from '../services/hootService';

const HootForm = ({ handleAddHoot, handleUpdateHoot, match, history }) => {
  const hootId = match.params.hootId;
  const [formData, setFormData] = useState({ title: '', text: '', category: 'news' });
  const [isEdit, setIsEdit] = useState(!!hootId);
  const [loading, setLoading] = useState(!!hootId);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEdit) {
      const fetchHoot = async () => {
        try {
          const hootData = await hootService.show(hootId);
          if (hootData && !hootData.error) {
            setFormData({
              title: hootData.title || '',
              text: hootData.text || '',
              category: hootData.category || 'news',
            });
          } else {
            setError('Hoot not found');
          }
        } catch (error) {
          console.error('Error fetching hoot for edit:', error);
          setError('Failed to load hoot');
        } finally {
          setLoading(false);
        }
      };
      fetchHoot();
    }
  }, [hootId, isEdit]);

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    try {
      if (isEdit && typeof handleUpdateHoot === 'function') {
        await handleUpdateHoot(hootId, formData);
      } else if (typeof handleAddHoot === 'function') {
        await handleAddHoot(formData);
      } else {
        throw new Error('Form handler not provided');
      }
      setFormData({ title: '', text: '', category: 'news' });
      history.push('/hoots');
    } catch (error) {
      console.error('Error submitting hoot:', error);
      setError('Failed to submit hoot: ' + error.message);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="title-input">Title:</label>
      <input
        required
        type="text"
        name="title"
        id="title-input"
        value={formData.title}
        onChange={handleChange}
      />
      <label htmlFor="text-input">Text:</label>
      <textarea
        required
        name="text"
        id="text-input"
        value={formData.text}
        onChange={handleChange}
      />
      <label htmlFor="category-input">Category:</label>
      <select
        name="category"
        id="category-input"
        value={formData.category}
        onChange={handleChange}
      >
        <option value="news">News</option>
        <option value="music">Music</option>
        <option value="sports">Sports</option>
      </select>
      <button type="submit">{isEdit ? 'UPDATE HOOT' : 'CREATE HOOT'}</button>
    </form>
  );
};

export default withRouter(HootForm);