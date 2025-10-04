import React from 'react';
import { Link } from 'react-router';

const HootList = (props) => {
  console.log('HootList rendering with hoots:', props.hoots);
  return (
    <main>
      <h1>Hoots</h1>
      <Link to="/hoots/new">Create New Hoot</Link>
      {props.hoots && props.hoots.length > 0 ? (
        props.hoots.map((hoot) => (
          <Link key={hoot._id} to={`/hoots/${hoot._id}`}>
            <article>
              <header>
                <h2>{hoot.title || 'Untitled'}</h2>
                <p>
                  {`${hoot.author?.username || 'Unknown'} posted on
                  ${new Date(hoot.createdAt).toLocaleDateString()}`}
                </p>
              </header>
              <p>{hoot.text}</p>
            </article>
          </Link>
        ))
      ) : (
        <p>No hoots available.</p>
      )}
    </main>
  );
};

export default HootList;