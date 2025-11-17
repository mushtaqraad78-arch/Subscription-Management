
import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SubscriberList from './components/SubscriberList';
import SubscriberModal from './components/SubscriberModal';
import ConfirmationModal from './components/ConfirmationModal';
import { useSubscribers } from './hooks/useSubscribers';
import { Subscriber } from './types';

function App() {
  const {
    stats,
    filteredSubscribers,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    selectedIds,
    addSubscriber,
    updateSubscriber,
    deleteSubscribers,
    renewSubscribers,
    backupData,
    restoreData,
    toggleSelectAll,
    handleSelect,
  } = useSubscribers();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubscriber, setEditingSubscriber] = useState<Subscriber | null>(null);
  
  const [confirmationState, setConfirmationState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({ isOpen: false, title: '', message: '', onConfirm: () => {} });

  const handleOpenModal = (subscriber?: Subscriber) => {
    setEditingSubscriber(subscriber || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSubscriber(null);
  };

  const handleSaveSubscriber = (subscriberData: Omit<Subscriber, 'id'> | Subscriber) => {
    if ('id' in subscriberData) {
      updateSubscriber(subscriberData as Subscriber);
    } else {
      addSubscriber(subscriberData);
    }
  };

  const handleDelete = (subscriber?: Subscriber) => {
      if (subscriber) {
          setConfirmationState({
              isOpen: true,
              title: "تأكيد الحذف",
              message: `هل أنت متأكد من حذف المشترك "${subscriber.name}"؟`,
              onConfirm: () => deleteSubscribers([subscriber.id])
          });
      }
  };

  const handleBulkDelete = () => {
      const idsToDelete = selectedIds.length > 0 ? selectedIds : filteredSubscribers.map(s => s.id);
      if (idsToDelete.length === 0) return;
      const count = idsToDelete.length;
      
      setConfirmationState({
          isOpen: true,
          title: "تأكيد الحذف الجماعي",
          message: `هل أنت متأكد من حذف ${count} مشترك${count > 1 ? 'ين' : ''}؟`,
          onConfirm: () => deleteSubscribers(idsToDelete)
      });
  };

  const handleBulkRenew = () => {
      const idsToRenew = selectedIds.length > 0 ? selectedIds : filteredSubscribers.map(s => s.id);
      if (idsToRenew.length === 0) return;
      renewSubscribers(idsToRenew);
  };
    
  return (
    <div className="min-h-screen">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onAdd={() => handleOpenModal()}
        onBackup={backupData}
        onRestore={restoreData}
        onRenew={handleBulkRenew}
        onDelete={handleBulkDelete}
        selectedCount={selectedIds.length}
      />
      <main>
        <Dashboard
          stats={stats}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <SubscriberList
          subscribers={filteredSubscribers}
          selectedIds={selectedIds}
          onSelect={handleSelect}
          onToggleSelectAll={toggleSelectAll}
          onEdit={handleOpenModal}
          onDelete={handleDelete}
        />
      </main>
      <SubscriberModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveSubscriber}
        subscriberToEdit={editingSubscriber}
      />
      <ConfirmationModal
        isOpen={confirmationState.isOpen}
        onClose={() => setConfirmationState({ ...confirmationState, isOpen: false })}
        onConfirm={confirmationState.onConfirm}
        title={confirmationState.title}
        message={confirmationState.message}
      />
    </div>
  );
}

export default App;