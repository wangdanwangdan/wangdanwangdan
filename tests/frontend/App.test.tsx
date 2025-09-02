import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

test('renders the chatbot interface', () => {
  render(<App />);
  const chatbotElement = screen.getByText(/chatbot/i);
  expect(chatbotElement).toBeInTheDocument();
});

test('renders the language selector', () => {
  render(<App />);
  const languageSelector = screen.getByLabelText(/select language/i);
  expect(languageSelector).toBeInTheDocument();
});

test('renders the image upload button', () => {
  render(<App />);
  const uploadButton = screen.getByText(/upload image/i);
  expect(uploadButton).toBeInTheDocument();
});

test('renders the camera button', () => {
  render(<App />);
  const cameraButton = screen.getByText(/take a picture/i);
  expect(cameraButton).toBeInTheDocument();
});