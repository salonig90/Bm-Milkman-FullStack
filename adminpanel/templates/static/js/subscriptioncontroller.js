app.controller('SubscriptionController', ['$scope', '$http', 'API_BASE_URL', function($scope, $http, API_BASE_URL) {
    $scope.items = [];
    $scope.newItem = { quantity_type: "1 lit" };
    $scope.categories = [];
    $scope.customers = [];
    $scope.products = [];
    $scope.isEditing = false;

    $scope.loadItems = function() {
        $http.get(API_BASE_URL + '/subscription/').then(function(response) {
            $scope.items = response.data;
        }, function(err) {
            console.error("Fetch error:", err);
        });
    };

    $scope.loadCategories = function() {
        $http.get(API_BASE_URL + '/category/').then(function(response) {
            $scope.categories = response.data;
        });
    };

    $scope.loadCustomers = function() {
        $http.get(API_BASE_URL + '/customer/').then(function(response) {
            $scope.customers = response.data;
        });
    };

    $scope.loadProducts = function() {
        $http.get(API_BASE_URL + '/product/').then(function(response) {
            $scope.products = response.data;
        });
    };

    $scope.addItem = function() {
        var dataToAdd = angular.copy($scope.newItem);
        
        // Format dates to YYYY-MM-DD for Django
        if (dataToAdd.start_date instanceof Date) {
            dataToAdd.start_date = dataToAdd.start_date.toISOString().split('T')[0];
        }
        if (dataToAdd.end_date instanceof Date) {
            dataToAdd.end_date = dataToAdd.end_date.toISOString().split('T')[0];
        }

        $http.post(API_BASE_URL + '/subscription/', dataToAdd).then(function() {
            $scope.newItem = { quantity_type: "1 lit" };
            $scope.loadItems();
        }, function(err) {
            alert("Error adding subscription: " + JSON.stringify(err.data));
        });
    };

    $scope.editItem = function(item) {
        $scope.isEditing = true;
        $scope.newItem = angular.copy(item);
        // Format dates for input[type="date"]
        if ($scope.newItem.start_date) $scope.newItem.start_date = new Date($scope.newItem.start_date);
        if ($scope.newItem.end_date) $scope.newItem.end_date = new Date($scope.newItem.end_date);
    };

    $scope.updateItem = function() {
        var dataToUpdate = angular.copy($scope.newItem);
        
        // Format dates to YYYY-MM-DD for Django
        if (dataToUpdate.start_date instanceof Date) {
            dataToUpdate.start_date = dataToUpdate.start_date.toISOString().split('T')[0];
        }
        if (dataToUpdate.end_date instanceof Date) {
            dataToUpdate.end_date = dataToUpdate.end_date.toISOString().split('T')[0];
        }

        $http.put(API_BASE_URL + '/subscription/' + dataToUpdate.id + '/', dataToUpdate).then(function() {
            $scope.cancelEdit();
            $scope.loadItems();
        }, function(err) {
            alert("Error updating subscription: " + JSON.stringify(err.data));
        });
    };

    $scope.cancelEdit = function() {
        $scope.isEditing = false;
        $scope.newItem = { quantity_type: "1 lit" };
    };

    $scope.deleteItem = function(id) {
        if(confirm("Are you sure?")) {
            $http.delete(API_BASE_URL + '/subscription/' + id + '/').then(function() {
                $scope.loadItems();
            });
        }
    };

    $scope.loadItems();
    $scope.loadCategories();
    $scope.loadCustomers();
    $scope.loadProducts();
}]);

