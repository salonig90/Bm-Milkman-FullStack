app.controller('ProductController', ['$scope', '$http', 'API_BASE_URL', function($scope, $http, API_BASE_URL) {
    $scope.items = [];
    $scope.newItem = {};
    $scope.categories = [];
    $scope.isEditing = false;

    $scope.loadItems = function() {
        $http.get(API_BASE_URL + '/product/').then(function(response) {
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

    $scope.addItem = function() {
        $http.post(API_BASE_URL + '/product/', $scope.newItem).then(function() {
            $scope.newItem = {};
            $scope.loadItems();
        }, function(err) {
            alert("Error adding product: " + JSON.stringify(err.data));
        });
    };

    $scope.editItem = function(item) {
        $scope.isEditing = true;
        $scope.newItem = angular.copy(item);
    };

    $scope.updateItem = function() {
        $http.put(API_BASE_URL + '/product/' + $scope.newItem.id + '/', $scope.newItem).then(function() {
            $scope.cancelEdit();
            $scope.loadItems();
        }, function(err) {
            alert("Error updating product: " + JSON.stringify(err.data));
        });
    };

    $scope.cancelEdit = function() {
        $scope.isEditing = false;
        $scope.newItem = {};
    };

    $scope.deleteItem = function(id) {
        if(confirm("Are you sure?")) {
            $http.delete(API_BASE_URL + '/product/' + id + '/').then(function() {
                $scope.loadItems();
            });
        }
    };

    $scope.loadItems();
    $scope.loadCategories();
}]);

