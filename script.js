// Stock Manager App - Spanish Mobile Version
class StockManager {
    constructor() {
        this.products = this.loadFromStorage();
        this.editingId = null;
        this.selectedProductId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.renderProducts();
        this.checkLowStock();
    }

    // Initialize DOM elements
    initializeElements() {
        this.form = document.getElementById('productForm');
        this.productName = document.getElementById('productName');
        this.productCategory = document.getElementById('productCategory');
        this.productQuantity = document.getElementById('productQuantity');
        this.minStock = document.getElementById('minStock');
        
        this.addBtn = document.getElementById('addBtn');
        this.updateBtn = document.getElementById('updateBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        
        this.sortBy = document.getElementById('sortBy');
        this.filterCategory = document.getElementById('filterCategory');
        this.productsList = document.getElementById('productsList');
        this.productCount = document.getElementById('productCount');
        
        // Modals
        this.modalOverlay = document.getElementById('modalOverlay');
        this.modalIcon = document.getElementById('modalIcon');
        this.modalTitle = document.getElementById('modalTitle');
        this.modalMessage = document.getElementById('modalMessage');
        this.modalOkBtn = document.getElementById('modalOkBtn');
        
        this.deleteModalOverlay = document.getElementById('deleteModalOverlay');
        this.deleteProductName = document.getElementById('deleteProductName');
        this.deleteModalCancelBtn = document.getElementById('deleteModalCancelBtn');
        this.deleteModalConfirmBtn = document.getElementById('deleteModalConfirmBtn');
    }

    // Bind event listeners
    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.updateBtn.addEventListener('click', () => this.updateProduct());
        this.cancelBtn.addEventListener('click', () => this.cancelEdit());
        
        this.sortBy.addEventListener('change', () => this.renderProducts());
        this.filterCategory.addEventListener('change', () => this.renderProducts());
        
        // Modal events
        this.modalOkBtn.addEventListener('click', () => this.hideModal());
        this.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.modalOverlay) this.hideModal();
        });
        
        this.deleteModalCancelBtn.addEventListener('click', () => this.hideDeleteModal());
        this.deleteModalConfirmBtn.addEventListener('click', () => this.confirmDelete());
        this.deleteModalOverlay.addEventListener('click', (e) => {
            if (e.target === this.deleteModalOverlay) this.hideDeleteModal();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
                this.hideDeleteModal();
                this.cancelEdit();
            }
        });
    }

    // Handle form submission
    handleSubmit(e) {
        e.preventDefault();
        
        const product = {
            id: this.editingId || Date.now().toString(),
            name: this.productName.value.trim(),
            category: this.productCategory.value,
            quantity: parseInt(this.productQuantity.value),
            minStock: parseInt(this.minStock.value),
            dateAdded: this.editingId ? 
                this.products.find(p => p.id === this.editingId)?.dateAdded || new Date().toISOString() :
                new Date().toISOString(),
            lastUpdated: new Date().toISOString()
        };

        if (this.editingId) {
            this.updateExistingProduct(product);
        } else {
            this.addNewProduct(product);
        }
    }

    // Add new product
    addNewProduct(product) {
        // Check for duplicate names
        if (this.products.some(p => p.name.toLowerCase() === product.name.toLowerCase())) {
            this.showModal('⚠️', 'Producto Duplicado', 
                `Ya existe un producto con el nombre "${product.name}". Por favor, usa un nombre diferente.`);
            return;
        }

        this.products.push(product);
        this.saveToStorage();
        this.renderProducts();
        this.clearForm();
        
        this.showModal('✅', 'Producto Agregado', 
            `"${product.name}" ha sido agregado exitosamente al inventario.`);
        
        this.checkLowStock();
    }

    // Update existing product
    updateExistingProduct(product) {
        const index = this.products.findIndex(p => p.id === this.editingId);
        if (index !== -1) {
            // Check for duplicate names (excluding current product)
            if (this.products.some(p => p.id !== this.editingId && 
                p.name.toLowerCase() === product.name.toLowerCase())) {
                this.showModal('⚠️', 'Producto Duplicado', 
                    `Ya existe otro producto con el nombre "${product.name}". Por favor, usa un nombre diferente.`);
                return;
            }

            this.products[index] = product;
            this.saveToStorage();
            this.renderProducts();
            this.cancelEdit();
            
            this.showModal('✅', 'Producto Actualizado', 
                `"${product.name}" ha sido actualizado exitosamente.`);
            
            this.checkLowStock();
        }
    }

    // Edit product
    editProduct(id) {
        const product = this.products.find(p => p.id === id);
        if (!product) return;

        this.editingId = id;
        this.productName.value = product.name;
        this.productCategory.value = product.category;
        this.productQuantity.value = product.quantity;
        this.minStock.value = product.minStock;

        this.addBtn.style.display = 'none';
        this.updateBtn.style.display = 'flex';
        this.cancelBtn.style.display = 'flex';

        // Scroll to form
        document.querySelector('.entry-card').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });

        // Focus on name field
        this.productName.focus();
    }

    // Update product (button click)
    updateProduct() {
        this.form.dispatchEvent(new Event('submit'));
    }

    // Cancel edit mode
    cancelEdit() {
        this.editingId = null;
        this.clearForm();
        
        this.addBtn.style.display = 'flex';
        this.updateBtn.style.display = 'none';
        this.cancelBtn.style.display = 'none';
        
        this.clearSelection();
    }

    // Clear form
    clearForm() {
        this.form.reset();
        this.productName.focus();
    }

    // Delete product
    deleteProduct(id) {
        const product = this.products.find(p => p.id === id);
        if (!product) return;

        this.deleteProductId = id;
        this.deleteProductName.textContent = product.name;
        this.showDeleteModal();
    }

    // Confirm delete
    confirmDelete() {
        if (!this.deleteProductId) return;

        const productName = this.products.find(p => p.id === this.deleteProductId)?.name;
        this.products = this.products.filter(p => p.id !== this.deleteProductId);
        
        // Cancel edit if deleting the product being edited
        if (this.editingId === this.deleteProductId) {
            this.cancelEdit();
        }
        
        this.saveToStorage();
        this.renderProducts();
        this.hideDeleteModal();
        
        this.showModal('🗑️', 'Producto Eliminado', 
            `"${productName}" ha sido eliminado del inventario.`);
        
        this.deleteProductId = null;
    }

    // Select/deselect product
    toggleProductSelection(id) {
        if (this.selectedProductId === id) {
            this.clearSelection();
        } else {
            this.selectedProductId = id;
            this.renderProducts();
        }
    }

    // Clear selection
    clearSelection() {
        this.selectedProductId = null;
        this.renderProducts();
    }

    // Render products list
    renderProducts() {
        let filteredProducts = [...this.products];

        // Apply category filter
        const categoryFilter = this.filterCategory.value;
        if (categoryFilter) {
            filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
        }

        // Apply sorting
        const sortBy = this.sortBy.value;
        filteredProducts.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name, 'es');
                case 'category':
                    return a.category.localeCompare(b.category, 'es') || 
                           a.name.localeCompare(b.name, 'es');
                case 'quantity':
                    return b.quantity - a.quantity || a.name.localeCompare(b.name, 'es');
                default:
                    return 0;
            }
        });

        // Update product count
        this.productCount.textContent = `${filteredProducts.length} producto${filteredProducts.length !== 1 ? 's' : ''}`;

        // Render products
        if (filteredProducts.length === 0) {
            this.renderEmptyState();
        } else {
            this.renderProductsList(filteredProducts);
        }
    }

    // Render empty state
    renderEmptyState() {
        this.productsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <p>No hay productos en el stock</p>
                <p class="empty-subtitle">Agrega tu primer producto usando el formulario de arriba</p>
            </div>
        `;
    }

    // Render products list
    renderProductsList(products) {
        this.productsList.innerHTML = products.map(product => {
            const isSelected = this.selectedProductId === product.id;
            const isLowStock = product.quantity <= product.minStock;
            const quantityClass = this.getQuantityClass(product.quantity, product.minStock);
            
            return `
                <div class="product-item ${isSelected ? 'selected' : ''} ${isLowStock ? 'low-stock' : ''}" 
                     onclick="stockManager.toggleProductSelection('${product.id}')">
                    ${isLowStock ? '<div class="low-stock-indicator">!</div>' : ''}
                    
                    <div class="product-header">
                        <div class="product-name">${product.name}</div>
                        <div class="product-actions" onclick="event.stopPropagation()">
                            <button class="action-btn edit-btn" onclick="stockManager.editProduct('${product.id}')" 
                                    title="Editar producto">
                                ✏️
                            </button>
                            <button class="action-btn delete-btn" onclick="stockManager.deleteProduct('${product.id}')"
                                    title="Eliminar producto">
                                🗑️
                            </button>
                        </div>
                    </div>
                    
                    <div class="product-details">
                        <div class="product-detail">
                            <span class="detail-label">Categoría</span>
                            <span class="detail-value category-badge">${product.category}</span>
                        </div>
                        
                        <div class="product-detail">
                            <span class="detail-label">Cantidad</span>
                            <span class="detail-value quantity-value ${quantityClass}">${product.quantity}</span>
                        </div>
                        
                        <div class="product-detail">
                            <span class="detail-label">Stock Mínimo</span>
                            <span class="detail-value">${product.minStock}</span>
                        </div>
                        
                        <div class="product-detail">
                            <span class="detail-label">Estado</span>
                            <span class="detail-value ${quantityClass}">
                                ${isLowStock ? '⚠️ Stock Bajo' : '✅ Disponible'}
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Get quantity class for styling
    getQuantityClass(quantity, minStock) {
        if (quantity <= minStock) return 'low';
        if (quantity <= minStock * 2) return 'medium';
        return 'high';
    }

    // Check for low stock and show notifications
    checkLowStock() {
        const lowStockProducts = this.products.filter(p => p.quantity <= p.minStock);
        
        if (lowStockProducts.length > 0) {
            // Show notification after a short delay to allow for other modals
            setTimeout(() => {
                const productNames = lowStockProducts.map(p => `• ${p.name} (${p.quantity} restantes)`).join('\n');
                
                this.showModal('⚠️', 'Alerta de Stock Bajo', 
                    `Los siguientes productos necesitan reposición:\n\n${productNames}\n\nRecomendamos reabastecer pronto.`);
            }, 500);
        }
    }

    // Show modal
    showModal(icon, title, message) {
        this.modalIcon.textContent = icon;
        this.modalTitle.textContent = title;
        this.modalMessage.textContent = message;
        this.modalMessage.style.whiteSpace = 'pre-line';
        this.modalOverlay.classList.add('show');
        
        // Focus on OK button for accessibility
        setTimeout(() => this.modalOkBtn.focus(), 100);
    }

    // Hide modal
    hideModal() {
        this.modalOverlay.classList.remove('show');
    }

    // Show delete modal
    showDeleteModal() {
        this.deleteModalOverlay.classList.add('show');
        setTimeout(() => this.deleteModalCancelBtn.focus(), 100);
    }

    // Hide delete modal
    hideDeleteModal() {
        this.deleteModalOverlay.classList.remove('show');
    }

    // Save to localStorage
    saveToStorage() {
        try {
            localStorage.setItem('stockManager_products', JSON.stringify(this.products));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            this.showModal('❌', 'Error de Almacenamiento', 
                'No se pudo guardar la información. Verifica el espacio disponible en tu dispositivo.');
        }
    }

    // Load from localStorage
    loadFromStorage() {
        try {
            const stored = localStorage.getItem('stockManager_products');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return [];
        }
    }

    // Export data (for backup)
    exportData() {
        const dataStr = JSON.stringify(this.products, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `stock_backup_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.showModal('💾', 'Datos Exportados', 
            'Los datos han sido exportados exitosamente. Guarda el archivo en un lugar seguro.');
    }

    // Import data (for restore)
    importData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedProducts = JSON.parse(e.target.result);
                
                if (Array.isArray(importedProducts)) {
                    this.products = importedProducts;
                    this.saveToStorage();
                    this.renderProducts();
                    this.cancelEdit();
                    
                    this.showModal('✅', 'Datos Importados', 
                        `Se han importado ${importedProducts.length} productos exitosamente.`);
                } else {
                    throw new Error('Formato de archivo inválido');
                }
            } catch (error) {
                this.showModal('❌', 'Error de Importación', 
                    'No se pudo importar el archivo. Verifica que sea un archivo de respaldo válido.');
            }
        };
        
        reader.readAsText(file);
    }

    // Add sample data for demo
    addSampleData() {
        const sampleProducts = [
            {
                id: Date.now().toString() + '1',
                name: 'Arroz Integral',
                category: 'Alimentación',
                quantity: 5,
                minStock: 10,
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            },
            {
                id: Date.now().toString() + '2',
                name: 'Agua Mineral',
                category: 'Bebidas',
                quantity: 25,
                minStock: 15,
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            },
            {
                id: Date.now().toString() + '3',
                name: 'Detergente',
                category: 'Limpieza',
                quantity: 3,
                minStock: 5,
                dateAdded: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            }
        ];

        this.products.push(...sampleProducts);
        this.saveToStorage();
        this.renderProducts();
        
        this.showModal('📦', 'Datos de Ejemplo Agregados', 
            'Se han agregado algunos productos de ejemplo para que puedas probar la aplicación.');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.stockManager = new StockManager();
    
    // Add sample data if no products exist (for demo purposes)
    if (stockManager.products.length === 0) {
        setTimeout(() => {
            const welcome = confirm('¡Bienvenido al Gestor de Stock!\n\n¿Te gustaría agregar algunos productos de ejemplo para probar la aplicación?');
            if (welcome) {
                stockManager.addSampleData();
            }
        }, 1000);
    }
});

// Service Worker registration for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}