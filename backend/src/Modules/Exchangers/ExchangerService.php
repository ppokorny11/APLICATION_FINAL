<?php
namespace App\Modules\Exchangers;

use App\Modules\Audit\AuditService;

class ExchangerService
{
    private ExchangerRepository $repo;
    private AuditService $logs;

    public function __construct()
    {
        $this->repo = new ExchangerRepository();
        $this->logs = new AuditService();
    }

    public function getAll(string $search, int $page, int $limit, string $sort, string $dir): array
    {
        return $this->repo->getAll($search, $page, $limit, $sort, $dir);
    }

    public function getById($id)
    {
        return $this->repo->getById($id);
    }
    /* ========= GET OF HEADER DETAILS ======== */
    public function getHeaderDetails($id)
    {
        return $this->repo->getHeaderDetails($id);
    }

    /* ========= CREATE & UPDATE ======== */
    public function createBasic($data)
    {
        //$this->logs->insertLog('create_exchanger', 
        //'Created exchanger:'.' '.$data['rok'].' '.$data['id_stanice'].' '.$data['oznaceni_stanice'].''.$data['obec'].''.$data['oblast'].'');
        return $this->repo->createBasic($data);
    }

    public function updateBasic($id, $data)
    {
        //$this->logs->insertLog('updated_exchanger_basic', 
        //'Updated exchanger BASIC: '.'Database ID: '.$id.' - '.$data['rok'].' '.$data['id_stanice'].' '.$data['oznaceni_stanice'].''.$data['obec'].''.$data['oblast'].'');
        return $this->repo->updateBasic($id, $data);
    }

    public function updateSite($id, $data)
    {
        $dataLogs = $this->repo->getById($id); // get current data for logging
        //$this->logs->insertLog('updated_exchanger_site',
        //'Updated exchanger SITE: '.'Database ID: '.$id.' - '.$dataLogs['rok'].' '.$dataLogs['id_stanice'].' '.$dataLogs['oznaceni_stanice'].''.$dataLogs['obec'].''.$dataLogs['oblast'].'');
        return $this->repo->updateSite($id, $data);
    }

    public function updateSoftware($id, $data)
    {
        $dataLogs = $this->repo->getById($id); // get current data for logging
        //$this->logs->insertLog('updated_exchanger_software',
        //'Updated exchanger SOFTWARE: '.'Database ID: '.$id.' - '.$dataLogs['rok'].' '.$dataLogs['id_stanice'].' '.$dataLogs['oznaceni_stanice'].''.$dataLogs['obec'].''.$dataLogs['oblast'].'');
        return $this->repo->updateSoftware($id, $data);
    }

    public function updateDocumentation($id, $data)
    {
        $dataLogs = $this->repo->getById($id); // get current data for logging
        //$this->logs->insertLog('updated_exchanger_documentation',
        //'Updated exchanger DOCUMENTATION: '.'Database ID: '.$id.' - '.$dataLogs['rok'].' '.$dataLogs['id_stanice'].' '.$dataLogs['oznaceni_stanice'].''.$dataLogs['obec'].''.$dataLogs['oblast'].'');
        return $this->repo->updateDocumentation($id, $data);
    }

    public function delete($id)
    {
        $dataLogs = $this->repo->getById($id); // get current data for logging
        //$this->logs->insertLog('deleted_exchanger',
        //'Deleted exchanger: '.'Database ID: '.$id.' - '.$dataLogs['rok'].' '.$dataLogs['id_stanice'].' '.$dataLogs['oznaceni_stanice'].''.$dataLogs['obec'].''.$dataLogs['oblast'].'');
        return $this->repo->delete($id);
    }

    // DUPLICATE STATION
    public function createDuplicateBasic($data) {
        return $this->repo->createDuplicateBasic($data);
    }

    public function updateDuplicateSite($id, $oldId) {
        return $this->repo->updateDuplicateSite($id, $oldId);    
    }

    // TOGGLE ACTIVE / DEACTIVE EXCHANGERS
    public function updateActive($id, $is_active) {
        return $this->repo->updateActive($id, $is_active);
    }

    // SELECTION OF USERS FOR EXCHANGER STATION
    public function getUsers() {
        return $this->repo->getUsers();
    }
}