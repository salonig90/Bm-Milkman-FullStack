app.controller('CategoryController', ['$scope', '$http', 'API_BASE_URL', function($scope, $http, API_BASE_URL) {
    $scope.items = [];
    $scope.newItem = {};
    $scope.isEditing = false;

    $scope.loadItems = function() {
        $http.get(API_BASE_URL + '/category/').then(function(response) {
            $scope.items = response.data;
        }, function(err) {
            console.error("Fetch error:", err);
        });
    };

    $scope.addItem = function() {
        $http.post(API_BASE_URL + '/category/', $scope.newItem).then(function() {
            $scope.newItem = {};
            $scope.loadItems();
        }, function(err) {
            alert("Error adding category: " + JSON.stringify(err.data));
        });
    };

    $scope.editItem = function(item) {
        $scope.isEditing = true;
        $scope.newItem = angular.copy(item);
    };

    $scope.updateItem = function() {
        $http.put(API_BASE_URL + '/category/' + $scope.newItem.id + '/', $scope.newItem).then(function() {
            $scope.cancelEdit();
            $scope.loadItems();
        }, function(err) {
            alert("Error updating category: " + JSON.stringify(err.data));
        });
    };

    $scope.cancelEdit = function() {
        $scope.isEditing = false;
        $scope.newItem = {};
    };

    $scope.deleteItem = function(id) {
        if(confirm("Are you sure?")) {
            $http.delete(API_BASE_URL + '/category/' + id + '/').then(function() {
                $scope.loadItems();
            });
        }
    };

    $scope.loadItems();
}]);

