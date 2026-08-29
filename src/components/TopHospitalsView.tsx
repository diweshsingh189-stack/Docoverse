import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  Search, 
  MapPin, 
  Phone, 
  PhoneCall, 
  Globe, 
  ExternalLink, 
  Filter, 
  RotateCcw, 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Bed, 
  Sparkles, 
  AlertCircle,
  Compass,
  Layers,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Clock,
  ArrowRight
} from 'lucide-react';
import { TOP_HOSPITALS, HOSPITAL_SPECIALTY_LIST } from '../data/hospitals';
import { Hospital, HospitalType, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface TopHospitalsViewProps {
  currentLanguage: Language;
  onOpenUpload: () => void;
}

export const TopHospitalsView: React.FC<TopHospitalsViewProps> = ({
  currentLanguage,
  onOpenUpload,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [only24x7Emergency, setOnly24x7Emergency] = useState(false);
  const [expandedHospitalId, setExpandedHospitalId] = useState<string | null>(null);

  // Derive unique states and cities
  const uniqueStates = useMemo(() => {
    const states = Array.from(new Set(TOP_HOSPITALS.map((h) => h.state))).sort();
    return states;
  }, []);

  const uniqueCities = useMemo(() => {
    const filteredByState = selectedState === 'all' 
      ? TOP_HOSPITALS 
      : TOP_HOSPITALS.filter((h) => h.state === selectedState);
    const cities = Array.from(new Set(filteredByState.map((h) => h.city))).sort();
    return cities;
  }, [selectedState]);

  const uniqueHospitalTypes: HospitalType[] = [
    'Government / Apex Institute',
    'Private Multispecialty',
    'Super Specialty Centre',
    'Charitable / Non-Profit',
    'Specialized Research Institute'
  ];

  // Filtering Logic
  const filteredHospitals = useMemo(() => {
    return TOP_HOSPITALS.filter((hospital) => {
      // 1. Search Query (Name, City, State, Landmark, Specialties)
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase().trim();
        const matchesName = hospital.name.toLowerCase().includes(query);
        const matchesCity = hospital.city.toLowerCase().includes(query);
        const matchesState = hospital.state.toLowerCase().includes(query);
        const matchesLandmark = hospital.landmark?.toLowerCase().includes(query) || false;
        const matchesSpecialties = hospital.specialties.some((s) => s.toLowerCase().includes(query));
        const matchesFacilities = hospital.facilities.some((f) => f.toLowerCase().includes(query));

        if (!matchesName && !matchesCity && !matchesState && !matchesLandmark && !matchesSpecialties && !matchesFacilities) {
          return false;
        }
      }

      // 2. State Filter
      if (selectedState !== 'all' && hospital.state !== selectedState) {
        return false;
      }

      // 3. City Filter
      if (selectedCity !== 'all' && hospital.city !== selectedCity) {
        return false;
      }

      // 4. Hospital Type Filter
      if (selectedType !== 'all' && hospital.type !== selectedType) {
        return false;
      }

      // 5. Specialty Filter
      if (selectedSpecialty !== 'all') {
        const specialtyLower = selectedSpecialty.toLowerCase();
        const hasSpecialty = hospital.specialties.some((s) => {
          const sLower = s.toLowerCase();
          // Keyword match check (e.g. oncology, cardiac, neuro, nephro, etc.)
          if (specialtyLower.includes('cardio') && sLower.includes('cardio')) return true;
          if (specialtyLower.includes('oncol') && sLower.includes('oncol')) return true;
          if (specialtyLower.includes('neuro') && sLower.includes('neuro')) return true;
          if (specialtyLower.includes('nephro') && sLower.includes('nephro')) return true;
          if (specialtyLower.includes('gastro') && sLower.includes('gastro')) return true;
          if (specialtyLower.includes('ortho') && sLower.includes('ortho')) return true;
          if (specialtyLower.includes('transplant') && (sLower.includes('transplant') || sLower.includes('bone marrow'))) return true;
          if (specialtyLower.includes('pediatric') && sLower.includes('pediatric')) return true;
          if (specialtyLower.includes('pulmon') && sLower.includes('pulmon')) return true;
          if (specialtyLower.includes('ophthalm') && (sLower.includes('ophthalm') || sLower.includes('eye') || sLower.includes('cornea') || sLower.includes('retina'))) return true;
          if (specialtyLower.includes('endocrin') && sLower.includes('endocrin')) return true;
          if (specialtyLower.includes('bone marrow') && sLower.includes('bone marrow')) return true;
          return sLower.includes(specialtyLower) || specialtyLower.includes(sLower);
        });

        if (!hasSpecialty) return false;
      }

      // 6. 24x7 Emergency Filter
      if (only24x7Emergency) {
        const has24x7 = hospital.facilities.some((f) => f.toLowerCase().includes('emergency') || f.toLowerCase().includes('24x7')) ||
          Boolean(hospital.emergencyPhone && hospital.emergencyPhone.trim() !== '');
        if (!has24x7) return false;
      }

      return true;
    });
  }, [searchTerm, selectedState, selectedCity, selectedType, selectedSpecialty, only24x7Emergency]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedState('all');
    setSelectedCity('all');
    setSelectedType('all');
    setSelectedSpecialty('all');
    setOnly24x7Emergency(false);
  };

  const isFilterActive = 
    searchTerm.trim() !== '' || 
    selectedState !== 'all' || 
    selectedCity !== 'all' || 
    selectedType !== 'all' || 
    selectedSpecialty !== 'all' || 
    only24x7Emergency;

  const toggleExpand = (hospitalId: string) => {
    setExpandedHospitalId((prev) => (prev === hospitalId ? null : hospitalId));
  };

  const getTypeBadgeStyle = (type: HospitalType) => {
    switch (type) {
      case 'Government / Apex Institute':
        return {
          background: 'rgba(56, 189, 248, 0.12)',
          color: '#38bdf8',
          border: '1px solid rgba(56, 189, 248, 0.3)'
        };
      case 'Specialized Research Institute':
        return {
          background: 'rgba(168, 85, 247, 0.12)',
          color: '#a855f7',
          border: '1px solid rgba(168, 85, 247, 0.3)'
        };
      case 'Charitable / Non-Profit':
        return {
          background: 'rgba(16, 185, 129, 0.12)',
          color: '#10b981',
          border: '1px solid rgba(16, 185, 129, 0.3)'
        };
      case 'Super Specialty Centre':
        return {
          background: 'rgba(245, 158, 11, 0.12)',
          color: '#f59e0b',
          border: '1px solid rgba(245, 158, 11, 0.3)'
        };
      case 'Private Multispecialty':
      default:
        return {
          background: 'rgba(99, 102, 241, 0.12)',
          color: '#818cf8',
          border: '1px solid rgba(99, 102, 241, 0.3)'
        };
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Top Hero Banner */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '6px 16px', 
            borderRadius: 'var(--radius-full)', 
            backgroundColor: 'var(--bg-subtle)', 
            border: '1px solid var(--border-subtle)', 
            fontSize: '0.85rem', 
            fontWeight: 600, 
            color: 'var(--brand-primary)', 
            marginBottom: '14px' 
          }}
        >
          <Building2 size={16} />
          <span>Verified Healthcare Directory • India</span>
        </div>

        <h1 
          style={{ 
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', 
            fontWeight: 800, 
            color: 'var(--text-primary)', 
            lineHeight: 1.25, 
            marginBottom: '12px' 
          }}
        >
          Top Hospitals & Medical Institutes
        </h1>

        <p 
          style={{ 
            fontSize: '1.05rem', 
            color: 'var(--text-secondary)', 
            maxWidth: '780px', 
            margin: '0 auto 20px', 
            lineHeight: 1.6 
          }}
        >
          Explore verified premier hospitals, apex national institutes, and super-specialty healthcare centres across India. Search by location, specialty, emergency hotline, official website, and map directions.
        </p>

        {/* Emergency Quick-Dial Helplines Alert */}
        <div 
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '12px 18px',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.86rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--status-warning)', fontWeight: 700 }}>
            <PhoneCall size={18} />
            <span>National Emergency Helplines:</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a href="tel:112" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)', fontWeight: 600 }}>
              <span style={{ color: 'var(--status-warning)', fontWeight: 800 }}>112</span> (All-in-One Emergency)
            </a>
            <span style={{ color: 'var(--border-strong)' }}>|</span>
            <a href="tel:108" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)', fontWeight: 600 }}>
              <span style={{ color: 'var(--status-warning)', fontWeight: 800 }}>108</span> (Ambulance / Medical)
            </a>
            <span style={{ color: 'var(--border-strong)' }}>|</span>
            <a href="tel:102" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)', fontWeight: 600 }}>
              <span style={{ color: 'var(--status-warning)', fontWeight: 800 }}>102</span> (Maternal / Infant)
            </a>
          </div>
        </div>
      </div>

      {/* Main Filter & Search Card */}
      <div 
        className="card" 
        style={{ 
          padding: '24px', 
          marginBottom: '28px',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--border-subtle)'
        }}
      >
        {/* Search Input Bar */}
        <div style={{ position: 'relative', marginBottom: '18px' }}>
          <Search 
            size={20} 
            color="var(--text-muted)" 
            style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} 
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search hospitals by name, city, state, landmark, or specialty (e.g. AIIMS, Oncology, Mumbai, Cardiology)..."
            style={{
              width: '100%',
              padding: '14px 44px 14px 48px',
              fontSize: '1rem',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-primary)',
              transition: 'border-color 0.2s, box-shadow 0.2s',
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                fontSize: '0.85rem',
                padding: '4px 8px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-surface)'
              }}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filters Grid */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', 
            gap: '14px',
            alignItems: 'center'
          }}
        >
          {/* State Filter */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
              State / UT
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedCity('all'); // reset city when state changes
              }}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              <option value="all">All States & UTs</option>
              {uniqueStates.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* City Filter */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
              City
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              <option value="all">All Cities ({uniqueCities.length})</option>
              {uniqueCities.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
          </div>

          {/* Hospital Type Filter */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
              Hospital Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              <option value="all">All Types</option>
              {uniqueHospitalTypes.map((ht) => (
                <option key={ht} value={ht}>{ht}</option>
              ))}
            </select>
          </div>

          {/* Specialty Filter */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '6px' }}>
              Clinical Specialty
            </label>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              <option value="all">All Specialties</option>
              {HOSPITAL_SPECIALTY_LIST.map((sp) => (
                <option key={sp} value={sp}>{sp}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Filter Strip & 24x7 Toggle */}
        <div 
          style={{ 
            marginTop: '16px', 
            paddingTop: '16px', 
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          {/* Quick Specialty Chips */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', flex: 1 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={14} color="var(--brand-primary)" />
              Quick:
            </span>
            {['Cardiology', 'Oncology', 'Neurology', 'Organ Transplants', 'Pediatrics'].map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(selectedSpecialty === spec ? 'all' : spec)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  backgroundColor: selectedSpecialty.toLowerCase().includes(spec.toLowerCase()) 
                    ? 'var(--brand-primary)' 
                    : 'var(--bg-subtle)',
                  color: selectedSpecialty.toLowerCase().includes(spec.toLowerCase())
                    ? '#ffffff'
                    : 'var(--text-secondary)',
                  border: '1px solid var(--border-subtle)',
                  transition: 'all 0.15s ease',
                }}
              >
                {spec}
              </button>
            ))}
          </div>

          {/* 24x7 Emergency Toggle + Reset Action */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <label 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                fontSize: '0.85rem', 
                color: 'var(--text-primary)', 
                cursor: 'pointer',
                fontWeight: 600,
                userSelect: 'none'
              }}
            >
              <input
                type="checkbox"
                checked={only24x7Emergency}
                onChange={(e) => setOnly24x7Emergency(e.target.checked)}
                style={{ accentColor: 'var(--status-warning)', width: '16px', height: '16px' }}
              />
              <span>24x7 Emergency Only</span>
            </label>

            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--brand-primary)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <RotateCcw size={13} />
                <span>Reset All</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Header Bar */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          flexWrap: 'wrap', 
          gap: '12px', 
          marginBottom: '20px' 
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Showing {filteredHospitals.length} {filteredHospitals.length === 1 ? 'Hospital' : 'Hospitals'}
          </h2>
          {isFilterActive && (
            <span 
              style={{ 
                padding: '2px 8px', 
                borderRadius: 'var(--radius-full)', 
                backgroundColor: 'rgba(14, 165, 233, 0.12)', 
                color: 'var(--brand-primary)', 
                fontSize: '0.78rem', 
                fontWeight: 700 
              }}
            >
              Filters Active
            </span>
          )}
        </div>

        <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShieldCheck size={16} color="var(--status-normal)" />
          <span>All official websites & map links are verified</span>
        </div>
      </div>

      {/* Hospital Cards List */}
      {filteredHospitals.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
          {filteredHospitals.map((hospital) => {
            const isExpanded = expandedHospitalId === hospital.id;
            const badgeStyle = getTypeBadgeStyle(hospital.type);

            return (
              <div 
                key={hospital.id}
                className="card"
                style={{
                  padding: '24px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                }}
              >
                {/* Header Row: Title, Type Pill, City Badge */}
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    justifyContent: 'space-between', 
                    flexWrap: 'wrap', 
                    gap: '12px',
                    marginBottom: '12px'
                  }}
                >
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <span 
                        style={{
                          padding: '3px 10px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          ...badgeStyle
                        }}
                      >
                        {hospital.type}
                      </span>

                      {hospital.established && (
                        <span 
                          style={{
                            padding: '3px 8px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--text-muted)',
                            border: '1px solid var(--border-subtle)'
                          }}
                        >
                          Est. {hospital.established}
                        </span>
                      )}

                      {hospital.bedCapacity && (
                        <span 
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '3px 8px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-subtle)'
                          }}
                        >
                          <Bed size={13} color="var(--brand-primary)" />
                          {hospital.bedCapacity}
                        </span>
                      )}
                    </div>

                    <h3 
                      style={{ 
                        fontSize: '1.3rem', 
                        fontWeight: 800, 
                        color: 'var(--text-primary)', 
                        lineHeight: 1.3,
                        marginBottom: '6px'
                      }}
                    >
                      {hospital.name}
                    </h3>
                  </div>

                  {/* Accreditations list */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    {hospital.accreditations.map((acc, i) => (
                      <span
                        key={i}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          backgroundColor: 'rgba(16, 185, 129, 0.1)',
                          color: 'var(--status-normal)',
                          border: '1px solid rgba(16, 185, 129, 0.25)'
                        }}
                      >
                        <CheckCircle2 size={12} />
                        {acc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p 
                  style={{ 
                    fontSize: '0.92rem', 
                    color: 'var(--text-secondary)', 
                    lineHeight: 1.6, 
                    marginBottom: '16px' 
                  }}
                >
                  {hospital.description}
                </p>

                {/* Location & Address Info */}
                <div 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
                    gap: '14px',
                    padding: '14px 16px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                    marginBottom: '16px'
                  }}
                >
                  {/* Address Section */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <MapPin size={17} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {hospital.city}, {hospital.state} — {hospital.pincode}
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
                          {hospital.address}
                        </div>
                        {hospital.landmark && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--brand-primary)', marginTop: '4px', fontWeight: 600 }}>
                            📍 Landmark: {hospital.landmark}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Contacts Section */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                      <Phone size={15} color="var(--brand-primary)" />
                      <span style={{ color: 'var(--text-muted)' }}>Hospital Line:</span>
                      <a 
                        href={`tel:${hospital.phone.replace(/[^0-9+]/g, '')}`} 
                        style={{ color: 'var(--brand-primary)', fontWeight: 600 }}
                      >
                        {hospital.phone}
                      </a>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                      <PhoneCall size={15} color="var(--status-warning)" />
                      <span style={{ color: 'var(--text-muted)' }}>24x7 Emergency:</span>
                      <a 
                        href={`tel:${hospital.emergencyPhone.replace(/[^0-9+]/g, '')}`} 
                        style={{ color: 'var(--status-warning)', fontWeight: 700 }}
                      >
                        {hospital.emergencyPhone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Specialties Tags */}
                <div style={{ marginBottom: '18px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Stethoscope size={14} color="var(--brand-primary)" />
                    <span>Specialties & Clinical Departments</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {hospital.specialties.map((spec, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expanded Facilities Drawer */}
                {isExpanded && (
                  <div 
                    style={{ 
                      padding: '16px', 
                      borderRadius: 'var(--radius-md)', 
                      backgroundColor: 'var(--bg-subtle)', 
                      border: '1px solid var(--border-medium)',
                      marginBottom: '18px',
                      animation: 'fadeIn 0.2s ease-in-out'
                    }}
                  >
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Activity size={15} color="var(--brand-primary)" />
                      <span>Key Facilities & Advanced Infrastructure</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                      {hospital.facilities.map((fac, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          <CheckCircle2 size={14} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
                          <span>{fac}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Card Action Buttons (Direct Links) */}
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    flexWrap: 'wrap', 
                    gap: '12px',
                    paddingTop: '16px',
                    borderTop: '1px solid var(--border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    {/* View on Map Button */}
                    <a
                      href={hospital.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <MapPin size={15} color="var(--brand-primary)" />
                      <span>View on Map</span>
                      <ExternalLink size={13} style={{ opacity: 0.7 }} />
                    </a>

                    {/* Official Website Button */}
                    <a
                      href={hospital.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <Globe size={15} color="var(--brand-primary)" />
                      <span>Official Website</span>
                      <ExternalLink size={13} style={{ opacity: 0.7 }} />
                    </a>

                    {/* Direct Call Button */}
                    <a
                      href={`tel:${hospital.phone.replace(/[^0-9+]/g, '')}`}
                      className="btn-secondary"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <Phone size={15} />
                      <span>Call</span>
                    </a>
                  </div>

                  {/* Toggle Key Facilities Button */}
                  <button
                    onClick={() => toggleExpand(hospital.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      padding: '6px 10px',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    <span>{isExpanded ? 'Hide Facilities' : 'Key Facilities'}</span>
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div 
          className="card" 
          style={{ 
            textAlign: 'center', 
            padding: '60px 20px', 
            marginBottom: '40px',
            borderRadius: 'var(--radius-xl)',
            backgroundColor: 'var(--bg-surface)'
          }}
        >
          <div 
            style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: 'var(--radius-full)', 
              backgroundColor: 'var(--bg-subtle)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 16px' 
            }}
          >
            <Building2 size={32} color="var(--text-muted)" />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
            No hospitals match your search criteria
          </h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 20px' }}>
            Try adjusting your search terms, selecting "All States" or "All Specialties", or clearing your filters.
          </p>
          <button
            onClick={handleResetFilters}
            className="btn-primary"
            style={{ padding: '10px 22px', fontSize: '0.92rem' }}
          >
            <RotateCcw size={16} />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}

      {/* Bottom Medical Explainer CTA */}
      <div 
        style={{
          padding: '32px 28px',
          borderRadius: 'var(--radius-xl)',
          background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '24px',
          marginBottom: '32px'
        }}
      >
        <div style={{ maxWidth: '680px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
            Have a diagnostic test report or discharge summary?
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Upload any medical lab test (CBC, Lipid Profile, LFT, KFT, Thyroid, Blood Sugar) to get an instant, plain-language explanation in your preferred Indian language.
          </p>
        </div>

        <button 
          className="btn-primary" 
          onClick={onOpenUpload}
          style={{ padding: '12px 24px', fontSize: '0.95rem', flexShrink: 0 }}
        >
          <span>Upload Report Now</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Educational & Directory Notice */}
      <div 
        style={{
          padding: '16px 20px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-subtle)',
          border: '1px solid var(--border-subtle)',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          lineHeight: 1.6,
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px'
        }}
      >
        <AlertCircle size={17} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Directory Transparency Note:</strong> Hospital information, addresses, websites, and helpline phone numbers are compiled from authentic public government and institutional records for patient accessibility. DocoVerse does not accept sponsorships or promotional fees for directory placements. In acute medical emergencies, call national ambulance helpline <strong>108 / 112</strong> immediately.
        </div>
      </div>
    </div>
  );
};
