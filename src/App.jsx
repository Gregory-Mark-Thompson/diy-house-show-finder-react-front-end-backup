import React, { useState, useEffect } from 'react';
import { Switch, Route, Redirect } from 'react-router';
import * as hootService from './services/hootService';
import HootList from './components/HootList';
import HootDetails from './components/HootDetails';
import HootForm from './components/HootForm';
import CommentForm from './components/CommentForm';

function App() {
  const [hoots, setHoots] = useState([]);

  useEffect(() => {
    const fetchHoots = async () => {
      try {
        console.log('Fetching hoots...');
        const hootData = await hootService.index();
        console.log('Hoots fetched:', hootData);
        setHoots(hootData || []);
      } catch (error) {
        console.error('Error fetching hoots:', error);
        setHoots([]);
      }
    };
    fetchHoots();
  }, []);

  const handleAddHoot = async (hootFormData) => {
    try {
      const newHoot = await hootService.create(hootFormData);
      setHoots([newHoot, ...hoots]);
    } catch (error) {
      console.error('Error creating hoot:', error);
      throw error;
    }
  };

  const handleUpdateHoot = async (hootId, hootFormData) => {
    try {
      const updatedHoot = await hootService.update(hootId, hootFormData);
      setHoots(hoots.map((hoot) => (hoot._id === hootId ? updatedHoot : hoot)));
    } catch (error) {
      console.error('Error updating hoot:', error);
      throw error;
    }
  };

  const handleDeleteHoot = async (hootId) => {
    try {
      await hootService.deleteHoot(hootId);
      setHoots(hoots.filter((hoot) => hoot._id !== hootId));
    } catch (error) {
      console.error('Error deleting hoot:', error);
    }
  };

  return (
    <div>
      <Switch>
        <Route exact path="/" render={() => <Redirect to="/hoots" />} />
        <Route exact path="/hoots" render={() => <HootList hoots={hoots} />} />
        <Route exact path="/hoots/new" render={() => <HootForm handleAddHoot={handleAddHoot} />} />
        <Route
          exact
          path="/hoots/:hootId"
          render={(props) => <HootDetails {...props} handleDeleteHoot={handleDeleteHoot} />}
        />
        <Route
          exact
          path="/hoots/:hootId/edit"
          render={(props) => <HootForm {...props} handleUpdateHoot={handleUpdateHoot} />}
        />
        <Route
          exact
          path="/hoots/:hootId/comments/:commentId/edit"
          render={(props) => <CommentForm {...props} />}
        />
      </Switch>
    </div>
  );
}

export default App;