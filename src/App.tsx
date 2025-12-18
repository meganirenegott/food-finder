import { useMemo, useState } from 'react';

import { deals } from './data/deal';
import { groceryItems } from './data/groceryItems';
import { groceryStores } from './data/groceryStore';
import logo from './assets/logo.png';

import './App.css';

function App() {
  const [selectedEthnicGroup, setSelectedEthnicGroup] = useState('');
  const [selectedReligion, setSelectedReligion] = useState('');
  const [selectedDiet, setSelectedDiet] = useState('');
  const [selectedStoreId, setSelectedStoreId] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'carousel'>('carousel');

  const itemById = useMemo(() => {
    const map = new Map<string, (typeof groceryItems)[number]>();
    groceryItems.forEach((item) => {
      map.set(item.id, item);
    });
    return map;
  }, []);

  const storeById = useMemo(() => {
    const map = new Map<string, (typeof groceryStores)[number]>();
    groceryStores.forEach((store) => {
      map.set(store.id, store);
    });
    return map;
  }, []);

  const dealsWithItems = useMemo(() => {
    return deals.filter((deal) => itemById.has(deal.groceryItemId));
  }, [itemById]);

  const priceFormatter = useMemo(
    () => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
    []
  );

  const filterOptions = useMemo(() => {
    const ethnicGroups = new Set<string>();
    const religions = new Set<string>();
    const diets = new Set<string>();
    const storeEntries = new Map<string, string>();

    dealsWithItems.forEach((deal) => {
      const item = itemById.get(deal.groceryItemId);
      if (!item) return;
      item.ethnicGroups.forEach((group) => ethnicGroups.add(group));
      item.religions.forEach((religion) => religions.add(religion));
      item.diets.forEach((diet) => diets.add(diet));
      const store = storeById.get(deal.groceryStoreId);
      if (store) {
        storeEntries.set(store.id, store.name);
      }
    });

    const toSortedArray = (values: Set<string>) =>
      Array.from(values).sort((a, b) => a.localeCompare(b));

    return {
      ethnicGroups: toSortedArray(ethnicGroups),
      religions: toSortedArray(religions),
      diets: toSortedArray(diets),
      stores: Array.from(storeEntries.entries())
        .sort(([, nameA], [, nameB]) => nameA.localeCompare(nameB))
        .map(([id, name]) => ({ id, name })),
    };
  }, [dealsWithItems, itemById, storeById]);

  const filteredDeals = useMemo(() => {
    return dealsWithItems.filter((deal) => {
      const item = itemById.get(deal.groceryItemId);
      if (!item) return false;
      const matchesEthnicGroup =
        !selectedEthnicGroup || item.ethnicGroups.has(selectedEthnicGroup);
      const matchesReligion =
        !selectedReligion || item.religions.has(selectedReligion);
      const matchesDiet = !selectedDiet || item.diets.has(selectedDiet);
      const matchesStore = !selectedStoreId || deal.groceryStoreId === selectedStoreId;

      return matchesEthnicGroup && matchesReligion && matchesDiet && matchesStore;
    });
  }, [
    dealsWithItems,
    itemById,
    selectedDiet,
    selectedEthnicGroup,
    selectedReligion,
    selectedStoreId,
  ]);

  return (
    <div className="app">
      <div className="app__hero">
        <header className="app__header">
          <img className="app__logo" src={logo} alt="Food Finder logo" />
          <div className="app__title">
            <h1>Food Finder Prototype 1</h1>
            <p>Discover fresh produce and meats from neighborhood ethnic grocery stores.</p>
          </div>
        </header>
      </div>
      <form className="filters" aria-label="Filter grocery items">
        <div className="filters__group">
          <label htmlFor="ethnic-group-filter">Ethnic group</label>
          <select
            id="ethnic-group-filter"
            value={selectedEthnicGroup}
            onChange={(event) => setSelectedEthnicGroup(event.target.value)}
          >
            <option value="">All ethnic groups</option>
            {filterOptions.ethnicGroups.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </select>
        </div>
        <div className="filters__group">
          <label htmlFor="religion-filter">Religion</label>
          <select
            id="religion-filter"
            value={selectedReligion}
            onChange={(event) => setSelectedReligion(event.target.value)}
          >
            <option value="">All religions</option>
            {filterOptions.religions.map((religion) => (
              <option key={religion} value={religion}>
                {religion}
              </option>
            ))}
          </select>
        </div>
        <div className="filters__group">
          <label htmlFor="diet-filter">Diet</label>
          <select
            id="diet-filter"
            value={selectedDiet}
            onChange={(event) => setSelectedDiet(event.target.value)}
          >
            <option value="">All diets</option>
            {filterOptions.diets.map((diet) => (
              <option key={diet} value={diet}>
                {diet}
              </option>
            ))}
          </select>
        </div>
        <div className="filters__group">
          <label htmlFor="store-filter">Store</label>
          <select
            id="store-filter"
            value={selectedStoreId}
            onChange={(event) => setSelectedStoreId(event.target.value)}
          >
            <option value="">All stores</option>
            {filterOptions.stores.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name}
              </option>
            ))}
          </select>
        </div>
      </form>
      <div className="view-pattern-wrapper">
        <button
          type="button"
          className="view-pattern"
          onClick={() => setViewMode((mode) => (mode === 'list' ? 'carousel' : 'list'))}
          aria-pressed={viewMode === 'carousel'}
        >
          View Pattern: {viewMode === 'list' ? 'List Mode' : 'Carousel'}
        </button>
      </div>
      <section
        className={`produce-grid produce-grid--${viewMode}`}
        aria-label="Ethnic grocery deals"
      >
        {filteredDeals.map((deal) => {
          const item = itemById.get(deal.groceryItemId);
          if (!item) {
            return null;
          }

          const store = storeById.get(deal.groceryStoreId);

          return (
            <figure
              className="produce-card"
              key={`${deal.groceryStoreId}-${deal.groceryItemId}-${deal.date}`}
            >
              <img src={item.image} alt={item.alt} loading="lazy" />
              <figcaption>
                <div className="deal-card__header">
                  <h3 className="deal-card__title">{item.name}</h3>
                  <span className="deal-card__price">
                    {priceFormatter.format(deal.price)}
                    <small>{` ${deal.unitOfPrice}`}</small>
                  </span>
                </div>
                <p className="deal-card__store">{store ? store.name : 'Unknown store'}</p>
                <p className="deal-card__details">{deal.duration}</p>
                <div className="deal-card__footer">
                  <span>Valid on {deal.date}</span>
                  <span
                    className={`deal-card__badge ${deal.confirmed ? 'deal-card__badge--confirmed' : 'deal-card__badge--pending'}`}
                  >
                    {deal.confirmed ? 'Confirmed' : 'Unverified'}
                  </span>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </section>
    </div>
  );
}

export default App;
