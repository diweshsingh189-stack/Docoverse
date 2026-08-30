import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Activity, 
  Heart, 
  ShieldCheck, 
  Upload, 
  ArrowRight, 
  Copy, 
  Check, 
  Printer, 
  AlertCircle, 
  CheckCircle2, 
  Sliders, 
  HelpCircle,
  TrendingDown,
  TrendingUp,
  Info,
  Sparkles
} from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { 
  NORMAL_RANGES_DATA, 
  NORMAL_RANGE_CATEGORIES, 
  NormalRangeItem 
} from '../data/normalRanges';

interface NormalRangesViewProps {
  currentLanguage: Language;
  onOpenUpload: () => void;
}

export const NormalRangesView: React.FC<NormalRangesViewProps> = ({
  currentLanguage,
  onOpenUpload,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('table');
  const [copied, setCopied] = useState<boolean>(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  // Interactive Value Checker State
  const [checkerTestId, setCheckerTestId] = useState<string>('fasting-blood-sugar');
  const [checkerInputValue, setCheckerInputValue] = useState<string>('85');

  // Active checker item
  const checkerItem = useMemo(() => {
    return NORMAL_RANGES_DATA.find((i) => i.id === checkerTestId) || NORMAL_RANGES_DATA[0];
  }, [checkerTestId]);

  // Checker evaluation
  const checkerResult = useMemo(() => {
    const val = parseFloat(checkerInputValue);
    if (isNaN(val)) return null;

    const { minVal, maxVal } = checkerItem;

    if (minVal !== null && maxVal !== null) {
      if (val < minVal) {
        return {
          status: 'low',
          label: 'Below Normal (Low)',
          color: 'var(--status-attention)',
          bg: 'var(--status-attention-bg)',
          message: checkerItem.lowMeaning,
        };
      } else if (val > maxVal) {
        return {
          status: 'high',
          label: 'Above Normal (High)',
          color: 'var(--status-warning)',
          bg: 'var(--status-warning-bg)',
          message: checkerItem.highMeaning,
        };
      } else {
        return {
          status: 'normal',
          label: 'Within Healthy Normal Range',
          color: 'var(--status-normal)',
          bg: 'var(--status-normal-bg)',
          message: 'This value is within the standard adult healthy reference interval.',
        };
      }
    } else if (minVal !== null && maxVal === null) {
      // e.g. HDL >= 40
      if (val < minVal) {
        return {
          status: 'low',
          label: 'Below Optimal',
          color: 'var(--status-attention)',
          bg: 'var(--status-attention-bg)',
          message: checkerItem.lowMeaning,
        };
      } else {
        return {
          status: 'normal',
          label: 'Optimal & Protective',
          color: 'var(--status-normal)',
          bg: 'var(--status-normal-bg)',
          message: checkerItem.highMeaning,
        };
      }
    } else if (minVal === null && maxVal !== null) {
      // e.g. Total Cholesterol < 200, HbA1c < 5.7
      if (val > maxVal) {
        return {
          status: 'high',
          label: 'Elevated / Above Desirable',
          color: 'var(--status-warning)',
          bg: 'var(--status-warning-bg)',
          message: checkerItem.highMeaning,
        };
      } else {
        return {
          status: 'normal',
          label: 'Optimal & Within Range',
          color: 'var(--status-normal)',
          bg: 'var(--status-normal-bg)',
          message: 'This parameter is in the recommended healthy target zone.',
        };
      }
    }
    return null;
  }, [checkerInputValue, checkerItem]);

  // Filtered List
  const filteredItems = useMemo(() => {
    return NORMAL_RANGES_DATA.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Gender filter
      if (genderFilter !== 'all') {
        if (item.gender && item.gender !== 'all' && item.gender !== genderFilter) {
          return false;
        }
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesHindi = item.hindiName ? item.hindiName.toLowerCase().includes(q) : false;
        const matchesUnit = item.unit.toLowerCase().includes(q);
        const matchesWhat = item.whatItMeasures.toLowerCase().includes(q);
        return matchesName || matchesHindi || matchesUnit || matchesWhat;
      }
      return true;
    });
  }, [selectedCategory, genderFilter, searchQuery]);

  const handleCopyTable = () => {
    const header = "Test / Parameter\tMinimum\tMaximum\tUnit\tCategory\n";
    const rows = filteredItems
      .map((i) => `${i.name}\t${i.minDisplay}\t${i.maxDisplay}\t${i.unit}\t${i.category}`)
      .join('\n');
    navigator.clipboard.writeText(header + rows);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="normal-ranges-view" style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 16px 60px' }}>
      
      {/* Header Banner */}
      <div 
        style={{
          textAlign: 'center',
          padding: '36px 20px 28px',
          background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.12) 0%, rgba(99, 102, 241, 0.08) 100%)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-subtle)',
          marginBottom: '32px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '9999px', background: 'var(--bg-surface)', border: '1px solid var(--border-medium)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-primary)', marginBottom: '14px' }}>
          <Activity size={16} />
          <span>Clinical Reference Standard</span>
        </div>

        <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px', letterSpacing: '-0.02em' }}>
          🩺 Full Body Normal Range Chart
        </h1>
        
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', maxWidth: '780px', margin: '0 auto 20px', lineHeight: 1.6 }}>
          Quick, reliable reference values for 35+ full-body blood tests, vital signs, metabolic panels, and essential organ biomarkers with minimums, maximums, and plain-language clinical insights.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button 
            className="btn-primary" 
            onClick={onOpenUpload}
            style={{ padding: '10px 20px', fontSize: '0.92rem', borderRadius: 'var(--radius-md)' }}
          >
            <Upload size={16} />
            <span>Upload Your Lab Report</span>
          </button>
          
          <button
            onClick={handleCopyTable}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-primary)',
              fontSize: '0.92rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {copied ? <Check size={16} color="var(--status-normal)" /> : <Copy size={16} />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Chart Data'}</span>
          </button>

          <button
            onClick={handlePrint}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-primary)',
              fontSize: '0.92rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Printer size={16} />
            <span>Print Reference Chart</span>
          </button>
        </div>
      </div>

      {/* Interactive Value Checker Box */}
      <div 
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          marginBottom: '32px',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--brand-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary)' }}>
              <Sliders size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                Interactive Range Evaluator
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                Select a test and enter your result to instantly check if it is normal, borderline, or elevated
              </p>
            </div>
          </div>

          <div style={{ fontSize: '0.8rem', padding: '4px 10px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
            Instant Evaluation
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', alignItems: 'flex-end', marginBottom: '20px' }}>
          {/* Test Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Choose Medical Test / Parameter:
            </label>
            <select
              value={checkerTestId}
              onChange={(e) => {
                setCheckerTestId(e.target.value);
                const item = NORMAL_RANGES_DATA.find((i) => i.id === e.target.value);
                if (item && item.minVal !== null && item.maxVal !== null) {
                  setCheckerInputValue(((item.minVal + item.maxVal) / 2).toFixed(1).replace('.0', ''));
                } else if (item && item.minVal !== null) {
                  setCheckerInputValue(String(item.minVal + 5));
                } else if (item && item.maxVal !== null) {
                  setCheckerInputValue(String(Math.max(1, item.maxVal - 10)));
                }
              }}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-medium)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                fontWeight: 600,
                outline: 'none',
              }}
            >
              {NORMAL_RANGES_DATA.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.icon} {item.name} ({item.unit})
                </option>
              ))}
            </select>
          </div>

          {/* Value Input */}
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Enter Your Observed Value ({checkerItem.unit}):
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <input
                type="number"
                step="any"
                value={checkerInputValue}
                onChange={(e) => setCheckerInputValue(e.target.value)}
                placeholder="e.g. 95"
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  paddingRight: '70px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-medium)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  outline: 'none',
                }}
              />
              <span style={{ position: 'absolute', right: '12px', fontSize: '0.82rem', color: 'var(--text-muted)', pointerEvents: 'none' }}>
                {checkerItem.unit}
              </span>
            </div>
          </div>

          {/* Reference Range Indicator */}
          <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-subtle)', border: '1px solid var(--border-subtle)' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Standard Reference Range:
            </span>
            <strong style={{ fontSize: '1.05rem', color: 'var(--brand-primary)' }}>
              {checkerItem.minDisplay} – {checkerItem.maxDisplay} {checkerItem.unit}
            </strong>
          </div>
        </div>

        {/* Evaluation Output Box */}
        {checkerResult && (
          <div 
            style={{
              padding: '16px 20px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: checkerResult.bg,
              border: `1px solid ${checkerResult.color}`,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
              transition: 'all 0.2s ease',
            }}
          >
            {checkerResult.status === 'normal' ? (
              <CheckCircle2 size={24} color={checkerResult.color} style={{ flexShrink: 0, marginTop: '2px' }} />
            ) : (
              <AlertCircle size={24} color={checkerResult.color} style={{ flexShrink: 0, marginTop: '2px' }} />
            )}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <span style={{ fontSize: '1rem', fontWeight: 800, color: checkerResult.color }}>
                  {checkerResult.label}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  ({checkerItem.name}: {checkerInputValue} {checkerItem.unit})
                </span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.5 }}>
                {checkerResult.message}
              </p>
              {checkerItem.clinicalNote && (
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '6px 0 0', fontStyle: 'italic' }}>
                  💡 {checkerItem.clinicalNote}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Filter and Search Bar Controls */}
      <div 
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        {/* Search and View Switcher */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Search Box */}
          <div style={{ position: 'relative', flex: '1', minWidth: '280px' }}>
            <Search 
              size={18} 
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} 
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by test name, e.g. Hemoglobin, Bilirubin, SpO2, Creatinine, TSH..."
              style={{
                width: '100%',
                padding: '12px 16px 12px 42px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-medium)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
              }}
            />
          </div>

          {/* Gender Filter Buttons */}
          <div style={{ display: 'inline-flex', padding: '4px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-medium)' }}>
            <button
              onClick={() => setGenderFilter('all')}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                backgroundColor: genderFilter === 'all' ? 'var(--brand-primary)' : 'transparent',
                color: genderFilter === 'all' ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              All Genders
            </button>
            <button
              onClick={() => setGenderFilter('male')}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                backgroundColor: genderFilter === 'male' ? 'var(--brand-primary)' : 'transparent',
                color: genderFilter === 'male' ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              👨 Male Specific
            </button>
            <button
              onClick={() => setGenderFilter('female')}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                backgroundColor: genderFilter === 'female' ? 'var(--brand-primary)' : 'transparent',
                color: genderFilter === 'female' ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              👩 Female Specific
            </button>
          </div>

          {/* Table vs Cards Toggle */}
          <div style={{ display: 'inline-flex', padding: '4px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-medium)' }}>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                backgroundColor: viewMode === 'table' ? 'var(--brand-primary)' : 'transparent',
                color: viewMode === 'table' ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              📋 Table View
            </button>
            <button
              onClick={() => setViewMode('cards')}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                fontWeight: 600,
                backgroundColor: viewMode === 'cards' ? 'var(--brand-primary)' : 'transparent',
                color: viewMode === 'cards' ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              📊 Cards View
            </button>
          </div>
        </div>

        {/* Category Pills Strip */}
        <div 
          style={{ 
            display: 'flex', 
            gap: '8px', 
            overflowX: 'auto', 
            paddingBottom: '4px',
            scrollbarWidth: 'thin'
          }}
        >
          {NORMAL_RANGE_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  backgroundColor: isActive ? 'var(--brand-primary)' : 'var(--bg-surface)',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  border: `1px solid ${isActive ? 'var(--brand-primary)' : 'var(--border-subtle)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Showing count */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
        <span>Showing <strong>{filteredItems.length}</strong> parameters</span>
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            style={{ color: 'var(--brand-primary)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}
          >
            Clear Search
          </button>
        )}
      </div>

      {/* TABLE VIEW */}
      {viewMode === 'table' && (
        <div 
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '32px',
          }}
        >
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-medium)', color: 'var(--text-primary)' }}>
                  <th style={{ padding: '14px 18px', fontWeight: 700 }}>🧪 Test / Parameter</th>
                  <th style={{ padding: '14px 18px', fontWeight: 700, width: '140px' }}>⬇️ Minimum</th>
                  <th style={{ padding: '14px 18px', fontWeight: 700, width: '140px' }}>⬆️ Maximum</th>
                  <th style={{ padding: '14px 18px', fontWeight: 700, width: '120px' }}>Unit</th>
                  <th style={{ padding: '14px 18px', fontWeight: 700 }}>What It Measures</th>
                  <th style={{ padding: '14px 18px', fontWeight: 700, textAlign: 'center', width: '100px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, idx) => {
                  const isExpanded = expandedItem === item.id;
                  return (
                    <React.Fragment key={item.id}>
                      <tr 
                        style={{ 
                          borderBottom: '1px solid var(--border-subtle)', 
                          backgroundColor: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.015)',
                          transition: 'background-color 0.15s ease',
                        }}
                      >
                        {/* Parameter Name */}
                        <td style={{ padding: '14px 18px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                            <div>
                              <strong style={{ color: 'var(--text-primary)', display: 'block' }}>{item.name}</strong>
                              {item.hindiName && (
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.hindiName}</span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Minimum */}
                        <td style={{ padding: '14px 18px' }}>
                          <span 
                            style={{
                              display: 'inline-block',
                              padding: '4px 10px',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: 'rgba(14, 165, 233, 0.08)',
                              color: 'var(--brand-primary)',
                              fontWeight: 700,
                              fontFamily: 'monospace',
                              fontSize: '0.95rem',
                            }}
                          >
                            {item.minDisplay}
                          </span>
                        </td>

                        {/* Maximum */}
                        <td style={{ padding: '14px 18px' }}>
                          <span 
                            style={{
                              display: 'inline-block',
                              padding: '4px 10px',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: 'rgba(16, 185, 129, 0.08)',
                              color: 'var(--status-normal)',
                              fontWeight: 700,
                              fontFamily: 'monospace',
                              fontSize: '0.95rem',
                            }}
                          >
                            {item.maxDisplay}
                          </span>
                        </td>

                        {/* Unit */}
                        <td style={{ padding: '14px 18px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                          <code>{item.unit}</code>
                        </td>

                        {/* What It Measures */}
                        <td style={{ padding: '14px 18px', color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.4 }}>
                          {item.whatItMeasures}
                        </td>

                        {/* Details Toggle */}
                        <td style={{ padding: '14px 18px', textAlign: 'center' }}>
                          <button
                            onClick={() => setExpandedItem(isExpanded ? null : item.id)}
                            style={{
                              padding: '6px 10px',
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: isExpanded ? 'var(--brand-primary)' : 'var(--bg-subtle)',
                              color: isExpanded ? '#ffffff' : 'var(--text-secondary)',
                              border: '1px solid var(--border-subtle)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            {isExpanded ? 'Hide' : 'Details'}
                          </button>
                        </td>
                      </tr>

                      {/* Expanded Details Row */}
                      {isExpanded && (
                        <tr style={{ backgroundColor: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-medium)' }}>
                          <td colSpan={6} style={{ padding: '16px 20px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                              <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-attention-bg)', border: '1px solid var(--status-attention)' }}>
                                <strong style={{ color: 'var(--status-attention)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                  <TrendingDown size={15} /> If Below Normal (&lt; {item.minDisplay} {item.unit}):
                                </strong>
                                <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.4 }}>
                                  {item.lowMeaning}
                                </p>
                              </div>

                              <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-warning-bg)', border: '1px solid var(--status-warning)' }}>
                                <strong style={{ color: 'var(--status-warning)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                                  <TrendingUp size={15} /> If Above Normal (&gt; {item.maxDisplay} {item.unit}):
                                </strong>
                                <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.4 }}>
                                  {item.highMeaning}
                                </p>
                              </div>
                            </div>
                            {item.clinicalNote && (
                              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '10px 0 0', fontStyle: 'italic' }}>
                                💡 <strong>Clinical Pearl:</strong> {item.clinicalNote}
                              </p>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CARDS VIEW */}
      {viewMode === 'cards' && (
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '18px',
            marginBottom: '36px',
          }}
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-lg)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-sm)',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
            >
              <div>
                {/* Card Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                        {item.name}
                      </h3>
                      {item.hindiName && (
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.hindiName}</span>
                      )}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', padding: '3px 8px', borderRadius: 'var(--radius-sm)', background: 'var(--bg-subtle)', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                    {item.category.replace('_', ' & ')}
                  </span>
                </div>

                {/* Range Pill Display */}
                <div 
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    marginBottom: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                      Healthy Interval
                    </span>
                    <strong style={{ fontSize: '1.15rem', color: 'var(--brand-primary)' }}>
                      {item.minDisplay} – {item.maxDisplay}
                    </strong>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                      Unit
                    </span>
                    <code style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.unit}
                    </code>
                  </div>
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                  {item.whatItMeasures}
                </p>
              </div>

              {/* Low / High Guidance */}
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--status-attention)' }}>⬇️ Low:</strong> {item.lowMeaning.slice(0, 85)}...
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--status-warning)' }}>⬆️ High:</strong> {item.highMeaning.slice(0, 85)}...
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload CTA Footer Card */}
      <div 
        style={{
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--brand-primary)',
          borderRadius: 'var(--radius-xl)',
          padding: '30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px',
          marginBottom: '28px',
        }}
      >
        <div style={{ maxWidth: '640px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--brand-primary)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '6px' }}>
            <Sparkles size={18} />
            <span>Automatic AI Report Decoder</span>
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Have your actual pathology report in hand?
          </h2>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
            Upload your CBC, LFT, KFT, Thyroid, Lipid, or Urine report to instantly extract all values, highlight abnormal parameters, and translate findings into simple language across 11 Indian languages.
          </p>
        </div>

        <button 
          className="btn-primary" 
          onClick={onOpenUpload}
          style={{ padding: '12px 24px', fontSize: '0.95rem', borderRadius: 'var(--radius-md)' }}
        >
          <Upload size={18} />
          <span>Upload Lab Report Now</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Disclaimer Section */}
      <div 
        style={{
          padding: '16px 20px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border-subtle)',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          lineHeight: 1.6,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <ShieldCheck size={22} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
        <div>
          <strong>Medical Reference Notice:</strong> Reference ranges vary by laboratory methodology, instrument calibration, reagent brands, age, and biological sex. These ranges represent widely accepted clinical guidelines and should be interpreted by a registered medical practitioner in the context of your complete clinical history.
        </div>
      </div>

    </div>
  );
};
