import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('Bhushan Sonawane Portfolio', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.add('dark');
  });

  it('renders identity, education, certifications, and target roles from resume', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /^Bhushan Sonawane/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/Dilip/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/Veermata Jijabai Technological Institute/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Sandip Institute of Technology and Research Centre/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/CGPA: 7\.23/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/CGPA: 7\.68/i).length).toBeGreaterThan(0);

    // 10th & 12th details removed
    expect(screen.queryByText(/Jawahar Navodaya Vidyalaya/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Higher Secondary Certificate/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Secondary School Certificate/i)).not.toBeInTheDocument();

    // Certifications from resume
    expect(screen.getByRole('heading', { name: /^Certifications$/i })).toBeInTheDocument();
    expect(screen.getByText(/Certificate of Completion in React\.js/i)).toBeInTheDocument();
    expect(screen.getByText(/Python & Data Science Essentials Bootcamp/i)).toBeInTheDocument();

    // Empty optional sections stay hidden
    expect(screen.queryByRole('heading', { name: /^Experience$/i })).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /Research & Technical Writing/i })
    ).not.toBeInTheDocument();
  });

  it('renders ONLY the 5 projects from the resume and filters accurately', () => {
    render(<App />);

    expect(
      screen.getByText('Multi-Agent Travel Planning System using LangGraph & MCP')
    ).toBeInTheDocument();
    expect(
      screen.getByText('AI Resume Assistant using Retrieval-Augmented Generation (RAG)')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Full-Stack Job Portal Web Application – HireHub')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Full-Stack E-Commerce Web Application – ShopSphere')
    ).toBeInTheDocument();
    expect(screen.getByText('Ecommerce Sales Dashboard – Power BI')).toBeInTheDocument();

    // Non-resume projects must NOT be shown
    expect(screen.queryByText(/Management Radar/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Income Expense Tracker/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Public Wi-Fi Security/i)).not.toBeInTheDocument();

    // Filter to AI & GenAI
    fireEvent.click(screen.getByRole('tab', { name: /AI & GenAI/i }));
    expect(
      screen.getByText('Multi-Agent Travel Planning System using LangGraph & MCP')
    ).toBeInTheDocument();
    expect(
      screen.getByText('AI Resume Assistant using Retrieval-Augmented Generation (RAG)')
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Full-Stack Job Portal Web Application – HireHub')
    ).not.toBeInTheDocument();

    // Filter to Data & Analytics
    fireEvent.click(screen.getByRole('tab', { name: /Data & Analytics/i }));
    expect(screen.getByText('Ecommerce Sales Dashboard – Power BI')).toBeInTheDocument();
    expect(
      screen.queryByText('AI Resume Assistant using Retrieval-Augmented Generation (RAG)')
    ).not.toBeInTheDocument();
  });

  it('opens and closes a project case study modal', () => {
    render(<App />);

    const caseStudyButtons = screen.getAllByRole('button', { name: /View Case Study/i });
    fireEvent.click(caseStudyButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Problem Context/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/System Architecture & Design/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('toggles light and dark theme', () => {
    render(<App />);

    const toggleButton = screen.getByRole('button', { name: /Switch to light mode/i });
    fireEvent.click(toggleButton);

    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem('bs-portfolio-theme')).toBe('light');

    const backToDark = screen.getByRole('button', { name: /Switch to dark mode/i });
    fireEvent.click(backToDark);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('opens resume preview modal and switches tabs', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Preview Resume/i }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Summary View/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/Certificate of Completion in React\.js/i)).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: /PDF Preview/i }));
    expect(within(dialog).getByTitle(/Resume PDF/i)).toBeInTheDocument();
  });

  it('validates contact form and triggers mailto fallback on valid submission', () => {
    render(<App />);

    expect(screen.getByText('bhushansonawane259@gmail.com')).toBeInTheDocument();
    expect(screen.queryByText(/bdsonawane_m25@ce\.vjti\.ac\.in/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Name$/i), {
      target: { value: 'Technical Recruiter' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /^Email$/i }), {
      target: { value: 'recruiter@company.com' },
    });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), {
      target: { value: 'Software Engineer Interview' },
    });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'We would like to invite you to discuss full-stack and AI roles.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(
      screen.getByText(/Validated! Opening your default email client/i)
    ).toBeInTheDocument();
  });
});
