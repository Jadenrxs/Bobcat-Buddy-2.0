import React, { useState } from 'react';
import { MOCK_DINING_MENU } from '../constants';
import { DiningMenu, DiningMenuItem } from '../types';
import { CoffeeIcon, UtensilsCrossedIcon, SoupIcon, XIcon, PlusIcon, ThumbsUpIcon, ThumbsDownIcon } from '../components/icons';

const mealInfo: { [key: string]: { icon: React.ReactElement, gradient: string } } = {
    Breakfast: {
        icon: <CoffeeIcon className="w-8 h-8 text-white" />,
        gradient: "from-amber-300 to-orange-500",
    },
    Lunch: {
        icon: <UtensilsCrossedIcon className="w-8 h-8 text-white" />,
        gradient: "from-green-400 to-blue-500",
    },
    Dinner: {
        icon: <SoupIcon className="w-8 h-8 text-white" />,
        gradient: "from-indigo-500 to-purple-600",
    },
};

const Tag: React.FC<{ label: string; color: string }> = ({ label, color }) => (
    <span className={`text-xs font-bold ${color} border ${color} bg-opacity-10 rounded-full px-2 py-0.5 ml-2`}>
        {label}
    </span>
);

const EditMenuModal: React.FC<{
    mealName: string;
    items: DiningMenuItem[];
    onClose: () => void;
    onSave: (mealName: keyof DiningMenu, newItems: DiningMenuItem[]) => void;
}> = ({ mealName, items, onClose, onSave }) => {
    const [editableItems, setEditableItems] = useState(items.map(item => ({...item})));

    const handleItemChange = (index: number, field: keyof DiningMenuItem, value: any) => {
        const newItems = [...editableItems];
        if (field === 'tags') {
            const currentTags = newItems[index].tags || [];
            if (value.checked) {
                currentTags.push(value.name as 'V' | 'GF');
            } else {
                const tagIndex = currentTags.indexOf(value.name as 'V' | 'GF');
                if (tagIndex > -1) {
                    currentTags.splice(tagIndex, 1);
                }
            }
             newItems[index] = { ...newItems[index], tags: currentTags };
        } else {
             newItems[index] = { ...newItems[index], [field]: value };
        }
        setEditableItems(newItems);
    };

    const addItem = () => {
        setEditableItems([...editableItems, { name: '', tags: [], upvotes: 0, downvotes: 0 }]);
    };
    
    const removeItem = (index: number) => {
        const newItems = editableItems.filter((_, i) => i !== index);
        setEditableItems(newItems);
    };

    const handleSave = () => {
        onSave(mealName.toLowerCase() as keyof DiningMenu, editableItems);
        onClose();
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Edit {mealName} Menu</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                   {editableItems.map((item, index) => (
                       <div key={index} className="flex items-center space-x-2 bg-gray-50 p-2 rounded-lg">
                           <input 
                                type="text"
                                value={item.name}
                                onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                                className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Menu item name"
                           />
                           <div className="flex items-center space-x-2">
                               <label className="flex items-center text-sm"><input type="checkbox" name="V" checked={item.tags?.includes('V')} onChange={(e) => handleItemChange(index, 'tags', e.target)} className="h-4 w-4 rounded mr-1"/>V</label>
                               <label className="flex items-center text-sm"><input type="checkbox" name="GF" checked={item.tags?.includes('GF')} onChange={(e) => handleItemChange(index, 'tags', e.target)} className="h-4 w-4 rounded mr-1"/>GF</label>
                           </div>
                           <button onClick={() => removeItem(index)} className="text-red-500 hover:text-red-700 p-1 rounded-full bg-red-100"><XIcon className="w-4 h-4"/></button>
                       </div>
                   ))}
                </div>
                 <button onClick={addItem} className="mt-4 w-full flex items-center justify-center text-sm font-semibold text-blue-600 hover:text-blue-800 py-2 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors">
                    <PlusIcon className="w-5 h-5 mr-2" /> Add Item
                </button>
                <div className="mt-6 flex justify-end space-x-3">
                    <button onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
                    <button onClick={handleSave} className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Save Changes</button>
                </div>
            </div>
        </div>
    )
};


const MealCard: React.FC<{ 
    title: string; 
    items: DiningMenuItem[]; 
    isAdmin: boolean; 
    onEdit: () => void;
    onVote: (itemIndex: number, voteType: 'up' | 'down') => void;
    votedItems: {[key: string]: 'up' | 'down'};
}> = ({ title, items, isAdmin, onEdit, onVote, votedItems }) => {
    const { icon, gradient } = mealInfo[title];

    return (
        <div className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-gradient-to-br ${gradient}`}>
            <div className={`p-5 relative`}>
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <div className="bg-white/30 p-3 rounded-full backdrop-blur-sm">
                           {icon}
                        </div>
                        <h3 className="text-2xl font-bold text-white tracking-tight text-shadow-md">{title}</h3>
                    </div>
                    {isAdmin && (
                        <button
                            onClick={onEdit}
                            className="bg-white/90 text-gray-800 px-3 py-1 text-xs font-semibold rounded-full hover:bg-white transition-colors shadow-md"
                        >
                            Edit
                        </button>
                    )}
                </div>
            </div>
            <div className="p-5 bg-white/80 backdrop-blur-md rounded-b-xl">
                <ul className="space-y-3 text-gray-800 font-medium">
                    {items.map((item, index) => {
                        const userVote = votedItems[item.name];
                        return (
                            <li key={index} className="flex items-center">
                                <span className={`h-2 w-2 bg-gradient-to-br ${gradient} rounded-full mr-3 flex-shrink-0`}></span>
                                <span className="flex-grow">{item.name}</span>
                                <div className="ml-auto flex items-center space-x-2">
                                    {item.tags?.includes('V') && <Tag label="V" color="text-green-600 border-green-500 bg-green-100" />}
                                    {item.tags?.includes('GF') && <Tag label="GF" color="text-sky-600 border-sky-500 bg-sky-100" />}
                                    
                                    <button onClick={() => onVote(index, 'up')} className={`p-1 rounded-full transition-colors ${userVote === 'up' ? 'bg-green-100 text-green-600' : 'text-gray-400 hover:bg-gray-100'}`}>
                                        <ThumbsUpIcon className="w-4 h-4"/>
                                    </button>
                                    {isAdmin && <span className="text-xs font-bold text-green-600">({item.upvotes})</span>}
                                    
                                    <button onClick={() => onVote(index, 'down')} className={`p-1 rounded-full transition-colors ${userVote === 'down' ? 'bg-red-100 text-red-600' : 'text-gray-400 hover:bg-gray-100'}`}>
                                        <ThumbsDownIcon className="w-4 h-4"/>
                                    </button>
                                    {isAdmin && <span className="text-xs font-bold text-red-600">({item.downvotes})</span>}
                                </div>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    );
};

const DiningPage: React.FC = () => {
    const [isAdminMode, setIsAdminMode] = useState(false);
    const [menu, setMenu] = useState<DiningMenu>(MOCK_DINING_MENU);
    const [editingMeal, setEditingMeal] = useState<keyof DiningMenu | null>(null);
    const [votedItems, setVotedItems] = useState<{ [key: string]: 'up' | 'down' }>({});

    const handleSaveMenu = (mealName: keyof DiningMenu, newItems: DiningMenuItem[]) => {
        setMenu(prevMenu => ({
            ...prevMenu,
            [mealName]: newItems
        }));
    };

    const handleVote = (mealKey: keyof DiningMenu, itemIndex: number, voteType: 'up' | 'down') => {
        const itemName = menu[mealKey][itemIndex].name;
        const currentVote = votedItems[itemName];

        setMenu(prevMenu => {
            const newMenu = { ...prevMenu };
            const newItems = [...newMenu[mealKey]];
            let itemToUpdate = { ...newItems[itemIndex] };

            if (currentVote === voteType) { // Undoing vote
                if (voteType === 'up') itemToUpdate.upvotes--;
                else itemToUpdate.downvotes--;
                setVotedItems(prev => {
                    const newVotes = {...prev};
                    delete newVotes[itemName];
                    return newVotes;
                });
            } else { // New vote or switching vote
                if (currentVote) { // Switching
                    if (currentVote === 'up') itemToUpdate.upvotes--;
                    else itemToUpdate.downvotes--;
                }
                if (voteType === 'up') itemToUpdate.upvotes++;
                else itemToUpdate.downvotes++;

                setVotedItems(prev => ({ ...prev, [itemName]: voteType }));
            }
            
            newItems[itemIndex] = itemToUpdate;
            newMenu[mealKey] = newItems;
            return newMenu;
        });
    };

    return (
        <div className="bg-gray-100 min-h-full">
            <div className="p-4 bg-white border-b">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Today's Dining</h2>
                        <p className="text-sm text-gray-500 font-medium">November 14, 2025</p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <label htmlFor="admin-toggle" className="text-xs font-medium text-gray-600">Admin</label>
                        <button
                          role="switch"
                          aria-checked={isAdminMode}
                          id="admin-toggle"
                          onClick={() => setIsAdminMode(!isAdminMode)}
                          className={`${
                            isAdminMode ? 'bg-blue-600' : 'bg-gray-300'
                          } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                        >
                          <span
                            className={`${
                              isAdminMode ? 'translate-x-6' : 'translate-x-1'
                            } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                          />
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-5">
                <MealCard title="Breakfast" items={menu.breakfast} isAdmin={isAdminMode} onEdit={() => setEditingMeal('breakfast')} onVote={(index, type) => handleVote('breakfast', index, type)} votedItems={votedItems} />
                <MealCard title="Lunch" items={menu.lunch} isAdmin={isAdminMode} onEdit={() => setEditingMeal('lunch')} onVote={(index, type) => handleVote('lunch', index, type)} votedItems={votedItems} />
                <MealCard title="Dinner" items={menu.dinner} isAdmin={isAdminMode} onEdit={() => setEditingMeal('dinner')} onVote={(index, type) => handleVote('dinner', index, type)} votedItems={votedItems} />
            </div>

            {editingMeal && (
                <EditMenuModal 
                    mealName={editingMeal.charAt(0).toUpperCase() + editingMeal.slice(1)}
                    items={menu[editingMeal]}
                    onClose={() => setEditingMeal(null)}
                    onSave={handleSaveMenu}
                />
            )}
        </div>
    );
};

export default DiningPage;