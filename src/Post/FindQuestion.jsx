import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import './FindQuestion.css';

function FindQuestion() {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [filters, setFilters] = useState({
    tag: '',
    title: '',
    date: ''
  });

  
  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const q = query(collection(db, 'questions'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const questionsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      console.log('Fetched questions:', questionsData); 
      setQuestions(questionsData);
      setFilteredQuestions(questionsData);
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  };


  useEffect(() => {
    let filtered = questions;
    
    if (filters.tag) {
      filtered = filtered.filter(q => 
        q.tags?.toLowerCase().includes(filters.tag.toLowerCase())
      );
    }
    
    if (filters.title) {
      filtered = filtered.filter(q => 
        q.title?.toLowerCase().includes(filters.title.toLowerCase())
      );
    }
    
    if (filters.date) {
      filtered = filtered.filter(q => {
        if (q.createdAt) {
          const questionDate = q.createdAt.toDate().toISOString().split('T')[0];
          return questionDate === filters.date;
        }
        return false;
      });
    }
    
    setFilteredQuestions(filtered);
  }, [filters, questions]);

  // Delete question
  const deleteQuestion = async (questionId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await deleteDoc(doc(db, 'questions', questionId));
        setQuestions(questions.filter(q => q.id !== questionId));
      } catch (error) {
        console.error('Error deleting question:', error);
      }
    }
  };

  return (
    <div className="find-question">
      <h1>Find Questions</h1>
   
      <div className="filters">
        <input
          type="text"
          placeholder="Filter by tag..."
          value={filters.tag}
          onChange={(e) => setFilters({...filters, tag: e.target.value})}
        />
        <input
          type="text"
          placeholder="Filter by title..."
          value={filters.title}
          onChange={(e) => setFilters({...filters, title: e.target.value})}
        />
        <input
          type="date"
          value={filters.date}
          onChange={(e) => setFilters({...filters, date: e.target.value})}
        />
      </div>


      <div className="questions-list">
        {filteredQuestions.map((question) => (
          <div
            key={question.id}
            className={`question-card ${expandedQuestion === question.id ? 'expanded' : ''}`}
          >
            <div className="question-header">
              <h3>{question.title}</h3>
              <div className="question-actions">
                <button 
                  className="expand-btn"
                  onClick={() => setExpandedQuestion(expandedQuestion === question.id ? null : question.id)}
                >
                  {expandedQuestion === question.id ? '▲' : '▼'}
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => deleteQuestion(question.id)}
                >
                  Delete
                </button>
              </div>
            </div>
            
            <div className="question-meta">
              <span className="tags">{question.tags}</span>
              <span className="date">
                {question.createdAt?.toDate().toLocaleDateString()}
              </span>
              <span className="type">{question.type}</span>
            </div>

            {expandedQuestion === question.id && (
              <div className="question-details">
             
                {question.abstract && (
                  <p><strong>Abstract:</strong> {question.abstract}</p>
                )}
                
        
                {question.description && (
                  <p><strong>Description:</strong> {question.description}</p>
                )}
                
            
                {question.imageData && (
                  <div className="image-section">
                    <p><strong>Image:</strong></p>
                    <img 
                      src={question.imageData} 
                      alt="Uploaded content" 
                      className="question-image"
                      onError={(e) => {
                        console.log('Image failed to load');
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                
            
                {!question.imageData && question.hasImage && (
                  <p><em>Image was attached but not stored due to size limits</em></p>
                )}
                
      
                <div className="debug-info">
                  <small>
                    ID: {question.id} | 
                    Type: {question.type} | 
                    Image: {question.imageData ? 'Yes' : 'No'} |
                    Size: {question.imageSize ? (question.imageSize / 1024).toFixed(2) + 'KB' : 'N/A'}
                  </small>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="no-questions">
          <p>No questions found. Create a new post!</p>
        </div>
      )}
    </div>
  );
}

export default FindQuestion;