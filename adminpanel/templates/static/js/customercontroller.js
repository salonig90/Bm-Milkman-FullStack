app.controller('CustomerController', ['$scope', '$http', 'API_BASE_URL', function($scope, $http, API_BASE_URL) {
    $scope.items = [];
    $scope.newItem = { is_active: true };
    $scope.isEditing = false;

    $scope.loadItems = function() {
        $http.get(API_BASE_URL + '/customer/').then(function(response) {
            $scope.items = response.data;
        }, function(err) {
            console.error("Fetch error:", err);
        });
    };

    $scope.addItem = function() {
        $http.post(API_BASE_URL + '/customer/', $scope.newItem).then(function() {
            $scope.newItem = { is_active: true };
            $scope.loadItems();
        }, function(err) {
            alert("Error adding customer: " + JSON.stringify(err.data));
        });
    };

    $scope.editItem = function(item) {
        $scope.isEditing = true;
        $scope.newItem = angular.copy(item);
        $scope.newItem.password = ""; 
    };

    $scope.updateItem = function() {
        var dataToUpdate = angular.copy($scope.newItem);
        if (!dataToUpdate.password) {
            delete dataToUpdate.password;
        }

        $http.put(API_BASE_URL + '/customer/' + dataToUpdate.id + '/', dataToUpdate).then(function() {
            $scope.cancelEdit();
            $scope.loadItems();
        }, function(err) {
            alert("Error updating customer: " + JSON.stringify(err.data));
        });
    };

    $scope.cancelEdit = function() {
        $scope.isEditing = false;
        $scope.newItem = { is_active: true };
    };

    $scope.deleteItem = function(id) {
        if(confirm("Are you sure?")) {
            $http.delete(API_BASE_URL + '/customer/' + id + '/').then(function() {
                $scope.loadItems();
            });
        }
    };

    $scope.loadItems();
}]);

